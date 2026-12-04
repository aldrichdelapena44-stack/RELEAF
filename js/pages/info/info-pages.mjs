/**
 * RELEAF - Profile, FAQ, About and Terms Pages
 */

import {
    element,
    routeLink
} from "../../utils/dom.mjs";

import {
    createEducationalLayout
} from "../../components/education-layout.mjs";

import {
    createProfilePage
} from "../profile/profile-page.mjs";

import {
    faqs
} from "../../../data/faqs.js";

import {
    termsContent
} from "../../../data/terms_content.js";

/*
 * Import only the generated public projection.
 * The original private About dataset must never
 * become a browser dependency.
 */

import {
    publicAbout
} from "./public-about.mjs";

export const INFO_ROUTES = Object.freeze([
    "ProfileActivity",
    "FAQActivity",
    "AboutActivity",
    "TermsActivity"
]);

const HOME = {
    label: "Home",
    activity: "HomeActivity"
};

const FEATURE_DESTINATIONS = [
    "WasteManagementActivity",
    "PlantationManagementActivity",
    "PestControlActivity"
];

function informationNavigation(excludedActivity) {
    const nav = element("nav", {
        className: "info-navigation",
        attrs: {
            "aria-label": "Related information pages"
        }
    });

    const destinations = [
        {
            activity: "HomeActivity",
            label: "Return to Home"
        },
        {
            activity: "FAQActivity",
            label: "FAQ"
        },
        {
            activity: "AboutActivity",
            label: "About RELEAF"
        },
        {
            activity: "TermsActivity",
            label: "Terms and Conditions"
        }
    ];

    for (const item of destinations) {
        if (item.activity === excludedActivity) {
            continue;
        }

        nav.append(
            routeLink(
                item.activity,
                item.label,
                {
                    className: "btn btn-secondary"
                }
            )
        );
    }

    return nav;
}

function createReadingPanel(title, body, dark = false) {
    const panel = element("section", {
        className: dark
            ? "info-panel info-panel--dark"
            : "info-panel"
    });

    panel.append(
        element("h2", {
            text: title
        }),

        element("p", {
            text: body
        })
    );

    return panel;
}

function createInfoNote(text) {
    return element("p", {
        className: "info-note",
        text
    });
}

/* =========================================================
   1. FREQUENTLY ASKED QUESTIONS
   ========================================================= */

function createFaqItem(record, index) {
    const item = element("details", {
        className: "faq-item"
    });

    const summary = element("summary");

    summary.append(
        element("span", {
            className: "faq-number",

            text: String(index + 1)
                .padStart(2, "0"),

            attrs: {
                "aria-hidden": "true"
            }
        }),

        element("span", {
            text: record.question
        })
    );

    const answer = element("div", {
        className: "faq-answer"
    });

    answer.append(
        element("p", {
            text: record.answer
        })
    );

    item.append(
        summary,
        answer
    );

    return item;
}

function createFaqPage() {
    const layout = createEducationalLayout({
        eyebrow: "WE ARE HERE TO HELP",

        title: "Frequently Asked Questions",

        description:
            "Find answers to common questions about RELEAF and its educational features.",

        breadcrumbs: [
            HOME,
            {
                label: "FAQ"
            }
        ],

        meta: [
            `${faqs.length} answered questions`
        ]
    });

    const list = element("div", {
        className: "faq-list"
    });

    faqs.forEach((record, index) => {
        list.append(
            createFaqItem(record, index)
        );
    });

    layout.body.append(
        list,

        createInfoNote(
            "The questions and answers are preserved from the original Android application. The production website supports offline learning after its initial online asset preparation has completed."
        ),

        informationNavigation("FAQActivity")
    );

    return layout.element;
}

/* =========================================================
   2. ABOUT RELEAF
   ========================================================= */

function createAboutIntroduction(section) {
    const panel = element("section", {
        className: "info-panel about-introduction"
    });

    const text = element("div", {
        className: "about-introduction__text"
    });

    text.append(
        element("span", {
            className: "eyebrow",
            text: "OUR ORIGINAL APPLICATION"
        }),

        element("h2", {
            text: "About RELEAF"
        }),

        element("p", {
            text: section.body
        })
    );

    panel.append(
        element("img", {
            attrs: {
                src: "./img/branding/releaf_logo_mark.png",
                alt: "RELEAF logo"
            }
        }),

        text
    );

    return panel;
}

function createAboutFeatures(section) {
    const panel = element("section", {
        className: "info-panel"
    });

    const grid = element("div", {
        className: "about-features"
    });

    section.features.forEach((feature, index) => {
        const card = element("article", {
            className: "about-feature"
        });

        card.append(
            element("h3", {
                text: feature.heading
            }),

            element("p", {
                text: feature.body
            })
        );

        const destination =
            FEATURE_DESTINATIONS[index];

        if (destination) {
            card.append(
                routeLink(
                    destination,
                    "Explore",
                    {
                        className: "btn btn-primary btn-small"
                    }
                )
            );
        }

        grid.append(card);
    });

    panel.append(
        element("h2", {
            text: section.heading
        }),

        grid
    );

    return panel;
}

function createAboutPage() {
    const layout = createEducationalLayout({
        eyebrow: "LEARN. GROW. LIVE SUSTAINABLY.",

        title: publicAbout.title,

        description:
            "Discover the purpose, mission and educational foundation of RELEAF.",

        breadcrumbs: [
            HOME,
            {
                label: "About RELEAF"
            }
        ]
    });

    const reading = element("div", {
        className: "info-reading"
    });

    for (const section of publicAbout.sections) {
        if (section.id === "description") {
            reading.append(
                createAboutIntroduction(section)
            );

        } else if (section.id === "features") {
            reading.append(
                createAboutFeatures(section)
            );

        } else if (section.id === "version") {
            reading.append(
                createReadingPanel(
                    "Original Android Application Version",
                    section.body
                )
            );

        } else {
            reading.append(
                createReadingPanel(
                    section.heading,
                    section.body,
                    section.id === "mission"
                )
            );
        }
    }

    reading.append(
        createInfoNote(
            "This website is an adaptation of the original RELEAF Android application. The original mission, learning features, audience, development-team attribution and Android version information are retained. Production offline access requires successful initial online preparation and a supported browser."
        )
    );

    layout.body.append(
        reading,
        informationNavigation("AboutActivity")
    );

    return layout.element;
}

/* =========================================================
   3. TERMS AND CONDITIONS
   ========================================================= */

function createTermsPage() {
    const layout = createEducationalLayout({
        eyebrow: "RESPONSIBLE USE OF RELEAF",

        title: termsContent.title,

        description:
            "Read the original terms governing educational and informational use of RELEAF.",

        breadcrumbs: [
            HOME,
            {
                label: "Terms and Conditions"
            }
        ],

        meta: [
            `${termsContent.clauses.length} clauses`
        ]
    });

    const reading = element("div", {
        className: "info-reading"
    });

    reading.append(
        createReadingPanel(
            "Introduction",
            termsContent.introduction,
            true
        )
    );

    for (const clause of termsContent.clauses) {
        reading.append(
            createReadingPanel(
                clause.heading,
                clause.body
            )
        );
    }

    reading.append(
        createReadingPanel(
            "Closing Statement",
            termsContent.closing
        ),

        createInfoNote(
            "These terms are reproduced from the original application. A website-specific privacy and terms review is still required before public deployment."
        )
    );

    layout.body.append(
        reading,
        informationNavigation("TermsActivity")
    );

    return layout.element;
}

/* =========================================================
   4. INFORMATION ROUTE DISPATCH
   ========================================================= */

export function createInfoPage(result, context) {
    if (result.kind !== "route") {
        return null;
    }

    switch (result.route.activity) {
        case "ProfileActivity":
            return createProfilePage(context);

        case "FAQActivity":
            return createFaqPage();

        case "AboutActivity":
            return createAboutPage();

        case "TermsActivity":
            return createTermsPage();

        default:
            return null;
    }
}
