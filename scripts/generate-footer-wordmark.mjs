/**
 * RELEAF - Transparent Cream Footer Wordmark
 *
 * Generate a presentation-only derivative from the approved
 * original RELEAF wordmark. Never overwrite the original.
 */

import {
    readFileSync,
    writeFileSync,
    mkdirSync
} from "node:fs";

import {
    dirname,
    join
} from "node:path";

import {
    fileURLToPath
} from "node:url";

import {
    createHash
} from "node:crypto";

import {
    createRequire
} from "node:module";

const require = createRequire(import.meta.url);

const sharp = require("sharp");

const root = fileURLToPath(
    new URL("../", import.meta.url)
);

const input = join(
    root,
    "img",
    "banners",
    "releaf_logo_wordmark.png"
);

const output = join(
    root,
    "css",
    "components",
    "releaf-footer-wordmark.png"
);

function hash(buffer) {
    return createHash("sha256")
        .update(buffer)
        .digest("hex");
}

const original = readFileSync(input);

const before = hash(original);

const { data, info } = await sharp(original)
    .ensureAlpha()
    .raw()
    .toBuffer({
        resolveWithObject: true
    });

if (info.channels !== 4) {
    throw new Error(
        "Expected an RGBA wordmark source."
    );
}

const { width, height } = info;

const pixels = Buffer.alloc(
    width * height * 4
);

let minX = width;
let minY = height;
let maxX = -1;
let maxY = -1;

for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {

        const index = (y * width + x) * 4;

        const red = data[index];
        const green = data[index + 1];
        const blue = data[index + 2];
        const alpha = data[index + 3];

        /*
         * Light neutral pixels become transparent.
         * The darker and saturated green logo shapes
         * become a cream-colored monochrome wordmark.
         *
         * Existing transparency is preserved.
         */

        const strength =
            255 - Math.min(
                red,
                green,
                blue
            );

        const coverage = Math.max(
            0,
            Math.min(
                1,
                (strength - 26) / 100
            )
        );

        const opacity = Math.round(
            alpha * coverage
        );

        // Approved RELEAF warm cream: #F8F7EF

        pixels[index] = 248;
        pixels[index + 1] = 247;
        pixels[index + 2] = 239;
        pixels[index + 3] = opacity;

        if (opacity > 10) {
            minX = Math.min(minX, x);
            minY = Math.min(minY, y);
            maxX = Math.max(maxX, x);
            maxY = Math.max(maxY, y);
        }
    }
}

if (
    maxX < minX ||
    maxY < minY
) {
    throw new Error(
        "No recognizable wordmark pixels found."
    );
}

const left = Math.max(
    0,
    minX - 4
);

const top = Math.max(
    0,
    minY - 4
);

const right = Math.min(
    width,
    maxX + 5
);

const bottom = Math.min(
    height,
    maxY + 5
);

const derivative = await sharp(
    pixels,

    {
        raw: {
            width,
            height,
            channels: 4
        }
    }
)
    .extract({
        left,
        top,
        width: right - left,
        height: bottom - top
    })
    .resize({
        width: 640,
        withoutEnlargement: true
    })
    .png()
    .toBuffer();

const metadata = await sharp(
    derivative
).metadata();

const stats = await sharp(
    derivative
).stats();

if (
    !metadata.hasAlpha ||
    stats.channels[3].min !== 0 ||
    stats.channels[3].max === 0
) {
    throw new Error(
        "The generated wordmark lacks the required transparency."
    );
}

mkdirSync(
    dirname(output),
    { recursive: true }
);

writeFileSync(
    output,
    derivative
);

if (hash(readFileSync(input)) !== before) {
    throw new Error(
        "Protected original wordmark was modified."
    );
}

console.log(
    "TRANSPARENT FOOTER WORDMARK GENERATED"
);

console.log(
    `Dimensions: ${metadata.width} x ${metadata.height}`
);

console.log(
    `Output bytes: ${derivative.length}`
);

console.log(
    "Original protected RELEAF wordmark unchanged."
);

console.log(
    "Output: css/components/releaf-footer-wordmark.png"
);
