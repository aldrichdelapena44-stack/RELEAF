import test from "node:test";

import assert from "node:assert/strict";

import {
    readFileSync,
    existsSync
} from "node:fs";

import {
    createAccountService,
    ACCOUNT_KEY
} from "../js/services/account-service.mjs";

import {
    publicAbout
} from "../js/pages/info/public-about.mjs";

import {
    INFO_ROUTES
} from "../js/pages/info/info-pages.mjs";

import {
    hrefFor,
    matchRoute
} from "../js/core/router.mjs";

async function loadDataset(filename) {
    const source = readFileSync(
        new URL(`../data/${filename}`, import.meta.url),
        "utf8"
    );

    return import(
        "data:text/javascript;base64," +
        Buffer.from(source, "utf8").toString("base64")
    );
}

function memoryStorage() {
    const records = new Map();

    return {
        read(key, fallback = null) {
            return records.has(key)
                ? structuredClone(records.get(key))
                : fallback;
        },

        write(key, value) {
            records.set(
                key,
                structuredClone(value)
            );
        }
    };
}

const { faqs } = await loadDataset("faqs.js");

const { termsContent } =
    await loadDataset("terms_content.js");

/*
 * The original private About data is inspected by
 * Node tests only. It is not imported by the website.
 */

const { aboutContent } =
    await loadDataset("about_content.js");

test("FAQ preserves all six original question and answer records", () => {
    assert.equal(
        faqs.length,
        6
    );

    faqs.forEach((record, index) => {
        assert.equal(record.index, index);

        assert.ok(record.question.trim());

        assert.ok(record.answer.trim());
    });

    const source = readFileSync(
        new URL(
            "../js/pages/info/info-pages.mjs",
            import.meta.url
        ),
        "utf8"
    );

    assert.match(source, /faqs\.forEach/);

    assert.match(source, /record\.question/);

    assert.match(source, /record\.answer/);

    assert.match(source, /element\("details"/);

    assert.match(source, /element\("summary"/);
});

test("Terms preserve the original introduction nine clauses and closing", () => {
    assert.ok(termsContent.title.trim());

    assert.ok(termsContent.introduction.trim());

    assert.equal(
        termsContent.clauses.length,
        9
    );

    assert.ok(termsContent.closing.trim());

    for (const clause of termsContent.clauses) {
        assert.ok(clause.heading.trim());
        assert.ok(clause.body.trim());
    }

    const source = readFileSync(
        new URL(
            "../js/pages/info/info-pages.mjs",
            import.meta.url
        ),
        "utf8"
    );

    assert.match(
        source,
        /termsContent\.introduction/
    );

    assert.match(
        source,
        /termsContent\.clauses/
    );

    assert.match(
        source,
        /termsContent\.closing/
    );
});

test("Public About projection preserves permitted content and excludes private contacts", () => {
    const allowed = [
        "description",
        "mission",
        "features",
        "audience",
        "development-team",
        "version"
    ];

    assert.equal(
        aboutContent.displayContacts,
        false
    );

    assert.deepEqual(
        publicAbout.sections.map(section => section.id),
        allowed
    );

    assert.equal(
        publicAbout.title,
        aboutContent.title
    );

    const permitted = allowed.map(id => {
        const original = aboutContent.sections.find(
            section => section.id === id
        );

        assert.ok(original);

        const projected = {
            id: original.id
        };

        if (original.heading !== undefined) {
            projected.heading = original.heading;
        }

        if (original.body !== undefined) {
            projected.body = original.body;
        }

        if (id === "features") {
            projected.features = original.features.map(
                feature => ({
                    heading: feature.heading,
                    body: feature.body
                })
            );
        }

        return projected;
    });

    assert.deepEqual(
        publicAbout.sections,
        permitted
    );

    const privateContact = aboutContent.sections.find(
        section => section.id === "contact"
    );

    assert.ok(privateContact);

    assert.equal(privateContact.display, false);

    const serialized = JSON.stringify(
        publicAbout
    ).toLowerCase();

    for (const address of privateContact.emails) {
        assert.ok(
            !serialized.includes(
                address.toLowerCase()
            ),
            "Unauthorized contact leaked into public About data."
        );
    }

    assert.equal(
        publicAbout.sections.find(
            section => section.id === "features"
        ).features.length,
        3
    );
});

test("Profile rename validates and persists the active local account name", () => {
    const storage = memoryStorage();

    const accounts = createAccountService(storage);

    accounts.createAccount(
        "Juan",
        "user"
    );

    const updated = accounts.renameAccount(
        "  Jose  "
    );

    assert.equal(updated.name, "Jose");

    assert.equal(updated.role, "user");

    assert.equal(updated.registered, true);

    const restored = createAccountService(
        storage
    );

    assert.equal(
        restored.getProfile().name,
        "Jose"
    );

    assert.equal(
        restored.renameAccount("JOSE").name,
        "JOSE"
    );

    assert.throws(
        () => restored.renameAccount("")
    );

    assert.equal(
        restored.getProfile().name,
        "JOSE"
    );
});

test("Account rename preserves role boundaries and rejects duplicate local identities", () => {
    const storage = memoryStorage();

    const accounts = createAccountService(storage);

    accounts.createAccount(
        "Maria",
        "admin"
    );

    accounts.createAccount(
        "Ana",
        "admin"
    );

    assert.throws(
        () => accounts.renameAccount("MARIA"),
        /already uses/
    );

    assert.equal(
        accounts.getProfile().name,
        "Ana"
    );

    assert.equal(
        accounts.renameAccount("Elena").role,
        "admin"
    );

    accounts.continueAsGuest();

    assert.throws(
        () => accounts.renameAccount("Pedro"),
        /Select a local account/
    );

    assert.equal(
        accounts.getProfile().guest,
        true
    );
});

test("Sign out preserves accounts and renamed accounts remain selectable", () => {
    const storage = memoryStorage();

    const accounts = createAccountService(storage);

    accounts.createAccount(
        "Juan",
        "user"
    );

    accounts.renameAccount(
        "Pedro"
    );

    accounts.signOut();

    assert.equal(
        accounts.getProfile().registered,
        false
    );

    const saved = storage.read(
        ACCOUNT_KEY
    );

    assert.equal(
        saved.accounts.length,
        1
    );

    assert.throws(
        () => accounts.login("Juan", "user"),
        /No local account/
    );

    assert.equal(
        accounts.login("Pedro", "user").name,
        "Pedro"
    );
});

test("Information routes preserve original Android activity mappings", () => {
    assert.deepEqual(
        INFO_ROUTES,
        [
            "ProfileActivity",
            "FAQActivity",
            "AboutActivity",
            "TermsActivity"
        ]
    );

    const expected = {
        ProfileActivity: "#/profile",
        FAQActivity: "#/faq",
        AboutActivity: "#/about",
        TermsActivity: "#/terms",
        ProfileSetupActivity: "#/profile/setup"
    };

    for (const [activity, route] of Object.entries(expected)) {
        assert.equal(
            hrefFor(activity),
            route
        );

        const result = matchRoute(
            route
        );

        assert.equal(result.kind, "route");

        assert.equal(
            result.route.activity,
            activity
        );
    }

    assert.ok(
        existsSync(
            new URL(
                "../img/icons/ic_profile_faceless.svg",
                import.meta.url
            )
        )
    );
});

test("Information pages are integrated without importing the private About repository", () => {
    const read = path => readFileSync(
        new URL(`../${path}`, import.meta.url),
        "utf8"
    );

    const html = read("index.html");

    const shell = read(
        "js/components/app-shell.mjs"
    );

    const app = read(
        "js/app.js"
    );

    const info = read(
        "js/pages/info/info-pages.mjs"
    );

    const profile = read(
        "js/pages/profile/profile-page.mjs"
    );

    const registry = read(
        "js/pages/educational-pages.mjs"
    );

    assert.match(
        html,
        /href="\.\/css\/pages\/info\.css"/
    );

    assert.match(
        shell,
        /createInfoPage\(result,/
    );

    assert.match(
        shell,
        /createEducationalPage\(result\)/
    );

    assert.match(
        app,
        /case "rename":/
    );

    assert.match(
        app,
        /case "signout":/
    );

    assert.match(
        profile,
        /Admin - Local Demo/
    );

    assert.match(
        profile,
        /createGardenActivityPanel/
    );

    assert.match(
        info,
        /from "\.\/public-about\.mjs"/
    );

    for (const source of [
        shell,
        app,
        info,
        profile,
        registry
    ]) {
        assert.doesNotMatch(
            source,
            /from\s+["'][^"']*about_content\.js["']/
        );
    }

    for (const activity of INFO_ROUTES) {
        assert.ok(
            info.includes(`case "${activity}"`),
            activity
        );
    }
});
