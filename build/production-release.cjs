/**
 * RELEAF - Production Optimization and Offline Release
 */

const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const sharp = require("sharp");

const {
    PROTECTED_IMAGES,
    buildInventory,
    releaseVersion,
    renderWorker
} = require("./release-tools.cjs");

const CSP = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "media-src 'self' blob:",
    "connect-src 'self' https://api.open-meteo.com https://geocoding-api.open-meteo.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com",
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'"
].join("; ");

function productionHtml(source) {
    if (
        /<script\b(?![^>]*\bsrc\s*=)[^>]*>/i.test(source)
    ) {
        throw new Error(
            "Production HTML contains an inline script incompatible with CSP."
        );
    }

    if (
        /http-equiv\s*=\s*["']Content-Security-Policy/i.test(source)
    ) {
        throw new Error(
            "Unexpected existing Content Security Policy."
        );
    }

    if (
        !/<head(?:\s[^>]*)?>/i.test(source) ||
        !/<\/body>/i.test(source)
    ) {
        throw new Error(
            "Production HTML structure is invalid."
        );
    }

    let html = source.replace(
        /<head(?:\s[^>]*)?>/i,

        match =>
            match +
            `<meta http-equiv="Content-Security-Policy" content="${CSP}">` +
            '<meta name="referrer" content="no-referrer">'
    );

    html = html.replace(
        /<\/body>/i,

        '<script defer src="./js/pwa-client.js"></script></body>'
    );

    return html;
}

class ProductionReleasePlugin {
    apply(compiler) {
        const {
            Compilation,
            sources
        } = compiler.webpack;

        compiler.hooks.thisCompilation.tap(
            "ProductionReleasePlugin",

            compilation => {
                compilation.hooks.processAssets.tapPromise(
                    {
                        name: "ProductionReleasePlugin",

                        stage:
                            Compilation.PROCESS_ASSETS_STAGE_REPORT
                    },

                    async () => {
                        const aliases = {};
                        const optimized = [];

                        const textual = compilation
                            .getAssets()
                            .filter(asset =>
                                /\.(html|css|js)$/i.test(asset.name)
                            );

                        const candidates = compilation
                            .getAssets()
                            .filter(asset =>
                                /^img\/.+\.png$/i.test(asset.name) &&
                                asset.source.size() > 244 * 1024 &&
                                !PROTECTED_IMAGES.has(asset.name)
                            );

                        for (const asset of candidates) {
                            const original = Buffer.from(
                                asset.source.source()
                            );

                            const derivative =
                                asset.name.replace(
                                    /\.png$/i,
                                    ".optimized.webp"
                                );

                            const converted = await sharp(original)
                                .webp({
                                    quality: 88,
                                    alphaQuality: 100,
                                    effort: 5
                                })
                                .toBuffer();

                            if (
                                converted.length >=
                                original.length * 0.9
                            ) {
                                continue;
                            }

                            let references = 0;

                            for (const entry of textual) {
                                const current =
                                    compilation.getAsset(
                                        entry.name
                                    );

                                const text = current
                                    .source
                                    .source()
                                    .toString();

                                if (!text.includes(asset.name)) {
                                    continue;
                                }

                                references +=
                                    text.split(asset.name).length - 1;

                                // Preserve original JS dataset paths for runtime validation.
                                if (/\.(?:js|mjs|cjs)$/i.test(entry.name)) {
                                    continue;
                                }


                                compilation.updateAsset(
                                    entry.name,

                                    new sources.RawSource(
                                        text.replaceAll(
                                            asset.name,
                                            derivative
                                        )
                                    )
                                );
                            }

                            if (!references) {
                                continue;
                            }

                            compilation.emitAsset(
                                derivative,

                                new sources.RawSource(
                                    converted
                                )
                            );

                            aliases[asset.name] = derivative;

                            optimized.push({
                                original: asset.name,
                                derivative,
                                originalBytes: original.length,
                                optimizedBytes: converted.length,
                                references
                            });
                        }

                        const clientPath = path.resolve(
                            compiler.context,
                            "js/pwa-client.js"
                        );

                        const templatePath = path.resolve(
                            compiler.context,
                            "service-worker.js"
                        );

                        compilation.fileDependencies.add(clientPath);
                        compilation.fileDependencies.add(templatePath);

                        compilation.emitAsset(
                            "js/pwa-client.js",

                            new sources.RawSource(
                                fs.readFileSync(clientPath)
                            ),
                            { minimized: true }
                        );

                        const htmlAsset =
                            compilation.getAsset("index.html");

                        if (!htmlAsset) {
                            throw new Error(
                                "Missing compiled index.html."
                            );
                        }

                        const html = productionHtml(
                            htmlAsset.source.source().toString()
                        );

                        compilation.updateAsset(
                            "index.html",
                            new sources.RawSource(html)
                        );

                        const assets = new Map(
                            compilation.getAssets().map(asset => [
                                asset.name,

                                Buffer.from(
                                    asset.source.source()
                                )
                            ])
                        );

                        const inventory = buildInventory(
                            assets,
                            aliases
                        );

                        const template = fs.readFileSync(
                            templatePath,
                            "utf8"
                        );

                        const version = releaseVersion(
                            inventory,
                            aliases,
                            template
                        );

                        const worker = renderWorker(
                            template,
                            version,
                            inventory,
                            aliases
                        );

                        compilation.emitAsset(
                            "service-worker.js",
                            new sources.RawSource(worker),
                            { minimized: true }
                        );

                        const report = {
                            release: version,

                            cachedAssetCount:
                                inventory.length,

                            cachedBytes:
                                inventory.reduce(
                                    (total, item) =>
                                        total + item.bytes,
                                    0
                                ),

                            optimized,

                            imageBytesSaved:
                                optimized.reduce(
                                    (total, item) =>
                                        total +
                                        item.originalBytes -
                                        item.optimizedBytes,
                                    0
                                ),

                            javascript: [...assets.entries()]
                                .filter(([name]) =>
                                    name.startsWith("js/") &&
                                    name.endsWith(".js")
                                )
                                .map(([name, buffer]) => ({
                                    name,
                                    bytes: buffer.length,

                                    gzipEstimate:
                                        zlib.gzipSync(buffer).length
                                })),

                            offlineAssets: inventory,

                            aliases
                        };

                        compilation.emitAsset(
                            "release-report.json",

                            new sources.RawSource(
                                JSON.stringify(report, null, 2)
                            )
                        );

                        console.log(
                            `RELEAF release: ${version}`
                        );

                        console.log(
                            `Offline assets: ${inventory.length}`
                        );

                        console.log(
                            `Optimized illustrations: ${optimized.length}`
                        );

                        console.log(
                            `Image transfer reduction: ${report.imageBytesSaved} bytes`
                        );
                    }
                );
            }
        );
    }
}

module.exports = {
    ProductionReleasePlugin,
    productionHtml,
    CSP
};
