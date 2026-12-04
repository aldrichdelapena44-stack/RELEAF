/**
 * RELEAF - Reusable Educational Cards
 */

import {
    element,
    routeLink
} from "../utils/dom.mjs";

export function plantCardData(plant, {
    number,
    badge = plant.season
} = {}) {

    return {
        title: plant.name,
        description: plant.description,
        image: plant.image,
        badge,
        number,
        activity: "PlantDetailActivity",
        params: { id: plant.id }
    };
}

export function pestCardData(pest, {
    number,
    badge = pest.type
} = {}) {

    return {
        title: pest.name,
        description: pest.meaning,
        image: pest.image,
        badge,
        number,
        activity: "PestDetailActivity",
        params: { id: pest.id }
    };
}

export function createLearningCard({
    title,
    description,
    image,
    badge,
    number,
    activity,
    params = {},
    actionLabel = "View details",
    variant = "",
    reveal = true
}) {

    if (
        typeof title !== "string" ||
        !title.trim()
    ) {
        throw new Error("Card title is required.");
    }

    const card = element("article", {
        className: variant === "feature"
            ? "learning-card learning-card--feature"
            : "learning-card",

        attrs: reveal
            ? { "data-reveal": "" }
            : {}
    });

    if (image) {

        if (
            !/^img\/(?:[A-Za-z0-9_-]+\/)+[A-Za-z0-9_.-]+\.(png|svg)$/i
                .test(image)
        ) {
            throw new Error("Invalid educational image path.");
        }

        const media = element("div", {
            className: "learning-card__media"
        });

        media.append(
            element("img", {
                attrs: {
                    src: `./${image}`,
                    alt: title,
                    loading: "lazy",
                    decoding: "async"
                }
            })
        );

        if (Number.isInteger(number) && number > 0) {

            media.append(
                element("span", {
                    className: "learning-card__number",
                    text: String(number).padStart(2, "0")
                })
            );
        }

        card.append(media);
    }

    const body = element("div", {
        className: "learning-card__body"
    });

    if (badge) {

        body.append(
            element("span", {
                className: "learning-card__badge",
                text: badge
            })
        );
    }

    body.append(
        element("h3", { text: title })
    );

    if (description) {

        body.append(
            element("p", {
                className: "learning-card__description",
                text: description
            })
        );
    }

    if (activity) {

        const action = routeLink(
            activity,
            `${actionLabel}`,
            {
                className: "btn btn-primary learning-card__action",
                params
            }
        );

        action.setAttribute(
            "aria-label",
            `${actionLabel}: ${title}`
        );

        body.append(action);
    }

    card.append(body);

    return card;
}

export function createPlantCard(plant, options = {}) {

    return createLearningCard({
        ...plantCardData(plant, options),
        reveal: options.reveal ?? true
    });
}

export function createPestCard(pest, options = {}) {

    return createLearningCard({
        ...pestCardData(pest, options),
        reveal: options.reveal ?? true
    });
}

export function createFeatureCard(options) {

    return createLearningCard({
        ...options,
        variant: "feature",
        actionLabel: options.actionLabel ?? "Explore"
    });
}

export function createSpecGrid(items) {

    const grid = element("dl", {
        className: "spec-grid"
    });

    for (const item of items) {

        if (
            typeof item.label !== "string" ||
            typeof item.value !== "string" ||
            !item.value.trim()
        ) {
            continue;
        }

        const panel = element("div", {
            className: "spec-grid__item"
        });

        panel.append(
            element("dt", { text: item.label }),
            element("dd", { text: item.value })
        );

        grid.append(panel);
    }

    return grid;
}
