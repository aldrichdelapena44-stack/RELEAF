import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(
    new URL("../css/tokens.css", import.meta.url),
    "utf8"
);

const tokens = new Map();

for (const match of css.matchAll(
    /(--[\w-]+):\s*(#[0-9A-Fa-f]{6})\s*;/g
)) {
    tokens.set(match[1], match[2].toUpperCase());
}

function luminance(hex) {

    const rgb = hex.slice(1)
        .match(/.{2}/g)
        .map(value => parseInt(value, 16) / 255)
        .map(value => value <= 0.04045
            ? value / 12.92
            : ((value + 0.055) / 1.055) ** 2.4
        );

    return (
        0.2126 * rgb[0] +
        0.7152 * rgb[1] +
        0.0722 * rgb[2]
    );
}

function contrast(first, second) {

    const a = luminance(first);
    const b = luminance(second);

    return (Math.max(a, b) + 0.05) /
        (Math.min(a, b) + 0.05);
}

test("Design tokens preserve the approved botanical palette", () => {

    const approved = {
        "--color-primary": "#273628",
        "--color-surface-dark": "#354636",
        "--color-border-dark": "#314132",
        "--color-accent": "#DBE4A6",
        "--color-cta": "#DBE4A6",
        "--color-background": "#F8F7EF",
        "--color-text-primary": "#252D1E",
        "--color-footer": "#1B261C",
        "--color-foliage-back": "#DBE4A6",
        "--color-foliage-middle": "#4A5F4B",
        "--color-foliage-front": "#354636"
    };

    for (const [name, expected] of Object.entries(approved)) {
        assert.equal(tokens.get(name), expected, name);
    }
});

test("Botanical foreground and background pairs meet AA contrast", () => {

    const pairs = [
        ["--color-cta-text", "--color-cta"],
        ["--color-cta-hover-text", "--color-cta-hover"],
        ["--color-text-primary", "--color-background"],
        ["--color-text-muted", "--color-background"],
        ["--color-text-light", "--color-primary"],
        ["--color-text-light", "--color-surface-dark"],
        ["--color-accent", "--color-primary"],
        ["--color-accent", "--color-surface-dark"],
        ["--color-text-light", "--color-footer"],
        ["--color-text-muted-dark", "--color-primary"]
    ];

    for (const [foreground, background] of pairs) {

        assert.ok(tokens.has(foreground));
        assert.ok(tokens.has(background));

        const ratio = contrast(
            tokens.get(foreground),
            tokens.get(background)
        );

        assert.ok(
            ratio >= 4.5,
            `${foreground} on ${background}: ${ratio.toFixed(2)}:1`
        );
    }
});
