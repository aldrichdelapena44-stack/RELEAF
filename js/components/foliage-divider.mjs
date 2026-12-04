/**
 * RELEAF - Seamless Botanical Foliage
 *
 * Three independently moving layers.
 * Each layer contains two identical SVG tiles.
 */

const SVG_NS = "http://www.w3.org/2000/svg";

export const FOLIAGE_LAYERS = Object.freeze([
    Object.freeze({ id: "back", duration: 45 }),
    Object.freeze({ id: "middle", duration: 32 }),
    Object.freeze({ id: "front", duration: 22 })
]);

const artwork = {
    back: {
        base: "M0 103 C80 103 105 76 190 98 S350 122 430 94 S630 103 720 103 V180 H0 Z",

        plants: [
            [54, 126, -18, 1.12, "fern"],
            [151, 121, 16, 1.25, "sprig"],
            [252, 132, -13, 1.05, "fern"],
            [356, 126, 14, 1.28, "sprig"],
            [460, 124, -19, 1.15, "fern"],
            [567, 125, 18, 1.18, "sprig"],
            [666, 130, -10, 1.02, "fern"]
        ]
    },

    middle: {
        base: "M0 124 C92 124 117 100 220 121 S390 144 490 116 S630 124 720 124 V180 H0 Z",

        plants: [
            [82, 150, 12, 1.04, "sprig"],
            [187, 146, -22, 1.02, "fern"],
            [292, 151, 20, 0.96, "sprig"],
            [395, 147, -16, 1.09, "fern"],
            [504, 151, 18, 1.02, "sprig"],
            [620, 146, -14, 1.06, "fern"]
        ]
    },

    front: {
        base: "M0 145 C90 145 130 126 220 144 S375 158 470 137 S630 145 720 145 V180 H0 Z",

        plants: [
            [42, 168, -20, 0.78, "sprig"],
            [125, 166, 15, 0.85, "fern"],
            [225, 170, -13, 0.82, "sprig"],
            [320, 164, 18, 0.88, "fern"],
            [420, 170, -15, 0.80, "sprig"],
            [521, 166, 22, 0.82, "fern"],
            [622, 170, -12, 0.84, "sprig"],
            [687, 170, 8, 0.68, "fern"]
        ]
    }
};

function svgElement(tag, attributes = {}) {

    const node = document.createElementNS(SVG_NS, tag);

    for (const [name, value] of Object.entries(attributes)) {
        node.setAttribute(name, String(value));
    }

    return node;
}

function addLeaf(parent, x, y, angle, scale) {

    const path = svgElement("path", {
        d: "M0 0 C-13 -10 -18 -28 -5 -46 C14 -32 17 -12 0 0 Z",
        transform:
            `translate(${x} ${y}) rotate(${angle}) scale(${scale})`,
        fill: "currentColor"
    });

    parent.append(path);
}

function createPlant(x, y, angle, scale, type) {

    const plant = svgElement("g", {
        transform:
            `translate(${x} ${y}) rotate(${angle}) scale(${scale})`
    });

    plant.append(
        svgElement("path", {
            d: "M0 4 Q-5 -40 3 -87",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": 2.4,
            "stroke-linecap": "round"
        })
    );

    if (type === "fern") {

        const positions = [
            [-13, 0.72],
            [-26, 0.68],
            [-39, 0.60],
            [-52, 0.50],
            [-65, 0.38]
        ];

        for (const [height, size] of positions) {
            addLeaf(plant, 0, height, -66, size);
            addLeaf(plant, 0, height - 3, 66, size);
        }

        addLeaf(plant, 3, -76, 5, 0.40);

    } else {

        addLeaf(plant, 0, -10, -58, 0.95);
        addLeaf(plant, 0, -24, 55, 0.88);
        addLeaf(plant, 0, -42, -45, 0.78);
        addLeaf(plant, 1, -57, 42, 0.66);
        addLeaf(plant, 3, -73, 4, 0.52);
    }

    return plant;
}

function createTile(id) {

    const design = artwork[id];

    const svg = svgElement("svg", {
        class: "foliage__tile",
        viewBox: "0 0 720 180",
        preserveAspectRatio: "none",
        "aria-hidden": "true",
        focusable: "false"
    });

    svg.append(
        svgElement("path", {
            d: design.base,
            fill: "currentColor"
        })
    );

    for (const plant of design.plants) {
        svg.append(createPlant(...plant));
    }

    return svg;
}

export function createFoliageDivider() {

    const divider = document.createElement("div");

    divider.className = "foliage-divider";
    divider.setAttribute("aria-hidden", "true");
    divider.dataset.paused = "false";

    for (const definition of FOLIAGE_LAYERS) {

        const layer = document.createElement("div");

        layer.className =
            `foliage__layer foliage__layer--${definition.id}`;

        const track = document.createElement("div");

        track.className = "foliage__track";

        const tile = createTile(definition.id);

        // Exact duplicated SVG tile creates the seamless loop.
        track.append(tile, tile.cloneNode(true));

        layer.append(track);
        divider.append(layer);
    }

    function setPaused(paused) {
        divider.dataset.paused = String(Boolean(paused));
    }

    return Object.freeze({
        element: divider,
        setPaused
    });
}
