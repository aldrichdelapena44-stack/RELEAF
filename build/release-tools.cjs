/**
 * RELEAF - Production Release Utilities
 */

const crypto = require("node:crypto");

const ROOT_ASSETS = new Set([
    "index.html",
    "404.html",
    "site.webmanifest",
    "icon.svg",
    "icon.png",
    "favicon.ico"
]);

const PROTECTED_IMAGES = new Set([
    "img/banners/ic_greeting_bird.png",
    "img/banners/releaf_logo_wordmark.png",
    "img/banners/splash_bottom_art.png",
    "img/branding/releaf_logo_mark.png"
]);

const PUBLIC_EXTENSIONS = new Set([
    "js",
    "css",
    "png",
    "webp",
    "jpg",
    "jpeg",
    "svg",
    "woff2",
    "ico"
]);

function publicAsset(name) {
    if (
        typeof name !== "string" ||
        name.includes("\\") ||
        name.split("/").some(part =>
            !part ||
            part === "." ||
            part === ".."
        )
    ) {
        return false;
    }

    if (ROOT_ASSETS.has(name)) {
        return true;
    }

    if (!/^(js|css|img|fonts|icons)\//.test(name)) {
        return false;
    }

    const extension = name
        .split(".")
        .at(-1)
        .toLowerCase();

    return PUBLIC_EXTENSIONS.has(extension);
}

function digest(buffer) {
    return crypto
        .createHash("sha256")
        .update(buffer)
        .digest("base64");
}

function buildInventory(assets, aliases = {}) {
    const excluded = new Set(
        Object.keys(aliases)
    );

    const inventory = [...assets.entries()]
        .filter(([name]) =>
            publicAsset(name) &&
            !excluded.has(name)
        )
        .map(([name, value]) => {
            const buffer = Buffer.from(value);

            return {
                path: name,
                bytes: buffer.length,
                integrity: `sha256-${digest(buffer)}`
            };
        })
        .sort((a, b) =>
            a.path.localeCompare(b.path, "en")
        );

    const paths = new Set(
        inventory.map(item => item.path)
    );

    for (const [original, derivative] of Object.entries(aliases)) {
        if (
            !publicAsset(original) ||
            !assets.has(original) ||
            !paths.has(derivative) ||
            original === derivative
        ) {
            throw new Error(
                `Invalid release alias: ${original}`
            );
        }
    }

    if (!paths.has("index.html")) {
        throw new Error(
            "Release inventory has no application shell."
        );
    }

    return inventory;
}

function releaseVersion(inventory, aliases, workerTemplate) {
    const orderedAliases = Object.fromEntries(
        Object.entries(aliases)
            .sort(([a], [b]) => a.localeCompare(b, "en"))
    );

    return crypto
        .createHash("sha256")
        .update(JSON.stringify(inventory))
        .update(JSON.stringify(orderedAliases))
        .update(workerTemplate)
        .digest("hex")
        .slice(0, 24);
}

function replaceExactlyOnce(source, marker, value) {
    if (source.split(marker).length !== 2) {
        throw new Error(
            `Unexpected template marker: ${marker}`
        );
    }

    return source.replace(marker, value);
}

function renderWorker(template, version, inventory, aliases) {
    let result = replaceExactlyOnce(
        template,
        '"__RELEAF_RELEASE__"',
        JSON.stringify(version)
    );

    result = replaceExactlyOnce(
        result,
        "/*__RELEAF_FILES__*/ []",
        JSON.stringify(inventory)
    );

    result = replaceExactlyOnce(
        result,
        "/*__RELEAF_ALIASES__*/ {}",
        JSON.stringify(aliases)
    );

    return result;
}

module.exports = {
    PROTECTED_IMAGES,
    publicAsset,
    buildInventory,
    releaseVersion,
    renderWorker
};
