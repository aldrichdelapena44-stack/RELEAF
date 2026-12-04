/**
 * RELEAF - Local Typography and Application Icons
 */

const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

function localFontPatterns() {
    const patterns = [];

    const packages = [
        {
            name: "manrope",
            packageName: "@fontsource-variable/manrope"
        },
        {
            name: "dm-sans",
            packageName: "@fontsource-variable/dm-sans"
        }
    ];

    for (const font of packages) {
        const css = require.resolve(
            `${font.packageName}/wght.css`
        );

        const directory = path.dirname(css);

        const source = fs.readFileSync(css, "utf8");

        patterns.push({
            from: css,
            to: `fonts/${font.name}/wght.css`
        });

        const referenced = new Set();

        for (const match of source.matchAll(
            /url\(\s*["']?(\.\/files\/[^"')]+)["']?\s*\)/g
        )) {
            referenced.add(match[1]);
        }

        if (!referenced.size) {
            throw new Error(
                `No local font files found for ${font.name}.`
            );
        }

        for (const relative of referenced) {
            if (
                !/^\.\/files\/[a-zA-Z0-9._-]+\.woff2$/.test(relative)
            ) {
                throw new Error(
                    `Unexpected font asset: ${relative}`
                );
            }

            const filename = relative.slice(2);
            const input = path.join(directory, filename);

            if (!fs.existsSync(input)) {
                throw new Error(
                    `Missing font asset: ${input}`
                );
            }

            patterns.push({
                from: input,
                to: `fonts/${font.name}/${filename}`
            });
        }

        const license = path.join(
            directory,
            "LICENSE"
        );

        if (!fs.existsSync(license)) {
            throw new Error(
                `Font license missing: ${font.name}`
            );
        }

        patterns.push({
            from: license,
            to: `fonts/${font.name}/LICENSE.txt`
        });
    }

    return patterns;
}

class ReleafIconsPlugin {
    apply(compiler) {
        const {
            Compilation,
            sources
        } = compiler.webpack;

        compiler.hooks.thisCompilation.tap(
            "ReleafIconsPlugin",

            compilation => {
                compilation.hooks.processAssets.tapPromise(
                    {
                        name: "ReleafIconsPlugin",

                        stage:
                            Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
                    },

                    async () => {
                        const input = path.resolve(
                            compiler.context,
                            "img/branding/releaf_logo_mark.png"
                        );

                        compilation.fileDependencies.add(
                            input
                        );

                        for (const size of [192, 512]) {
                            const buffer = await sharp(input)
                                .resize(size, size, {
                                    fit: "contain",

                                    background: "#F8F7EF"
                                })
                                .flatten({
                                    background: "#F8F7EF"
                                })
                                .png()
                                .toBuffer();

                            compilation.emitAsset(
                                `icons/icon-${size}.png`,

                                new sources.RawSource(
                                    buffer
                                )
                            );
                        }
                    }
                );
            }
        );
    }
}

module.exports = {
    localFontPatterns,
    ReleafIconsPlugin
};
