/**
 * RELEAF - Production Contact Privacy Audit
 *
 * Node-only verification script.
 * Never import this script into the browser application.
 */

import {
    readFileSync,
    readdirSync,
    existsSync
} from "node:fs";

import {
    join,
    relative,
    basename,
    extname
} from "node:path";

import {
    fileURLToPath
} from "node:url";

const root = fileURLToPath(
    new URL("../", import.meta.url)
);

const dist = join(root, "dist");

const source = readFileSync(
    join(root, "data", "about_content.js"),
    "utf8"
);

const { aboutContent } = await import(
    "data:text/javascript;base64," +
    Buffer.from(source, "utf8").toString("base64")
);

const contact = aboutContent.sections.find(
    section => section.id === "contact"
);

if (
    !contact ||
    contact.display !== false ||
    aboutContent.displayContacts !== false ||
    !Array.isArray(contact.emails) ||
    contact.emails.length === 0
) {
    throw new Error(
        "Cannot verify original contact authorization metadata."
    );
}

if (
    !existsSync(dist) ||
    !existsSync(join(dist, "index.html")) ||
    !existsSync(join(dist, "js", "app.js"))
) {
    throw new Error(
        "Production output missing. Run the production build first."
    );
}

const privateStrings = [
    ...contact.emails,
    contact.body
].filter(
    value =>
        typeof value === "string" &&
        value.trim()
);

const variants = new Set();

for (const value of privateStrings) {
    variants.add(
        value.toLowerCase()
    );

    variants.add(
        JSON.stringify(value)
            .slice(1, -1)
            .toLowerCase()
    );
}

const textExtensions = new Set([
    ".js",
    ".mjs",
    ".cjs",
    ".html",
    ".css",
    ".json",
    ".map",
    ".txt",
    ".md",
    ".svg",
    ".xml",
    ".webmanifest"
]);

function walk(directory) {
    const files = [];

    for (const entry of readdirSync(
        directory,
        { withFileTypes: true }
    )) {
        const path = join(
            directory,
            entry.name
        );

        if (entry.isDirectory()) {
            files.push(...walk(path));

        } else if (entry.isFile()) {
            files.push(path);
        }
    }

    return files;
}

let inspected = 0;

for (const file of walk(dist)) {
    const name = basename(file).toLowerCase();

    if (name === "about_content.js") {
        throw new Error(
            "Private About repository copied into production output."
        );
    }

    if (!textExtensions.has(extname(file).toLowerCase())) {
        continue;
    }

    const contents = readFileSync(
        file,
        "utf8"
    ).toLowerCase();

    inspected++;

    for (const value of variants) {
        if (contents.includes(value)) {
            throw new Error(
                "Unauthorized contact data detected in: " +
                relative(dist, file)
            );
        }
    }

    if (contents.includes("about_content.js")) {
        throw new Error(
            "Unexpected private About module reference in: " +
            relative(dist, file)
        );
    }
}

console.log(
    `PUBLIC BUNDLE AUDIT PASSED: ${inspected} textual files inspected.`
);

console.log(
    "No known unauthorized contact strings were detected."
);

console.log(
    "Original private About repository was not copied into dist."
);
