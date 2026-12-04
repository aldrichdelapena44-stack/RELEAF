import { createHarvestSchedulePanel } from "../../components/garden-panels.mjs";

/**
 * RELEAF - Notifications and Harvest Schedule
 */

import {
    element,
    routeLink,
    createIcon
} from "../../utils/dom.mjs";

import {
    createEducationalLayout
} from "../../components/education-layout.mjs";

import {
    notificationDefaults
} from "../../../data/notification_defaults.js";

export function buildNotificationContent(records) {
    if (!Array.isArray(records)) {
        throw new TypeError(
            "Original notification records are missing."
        );
    }

    for (const record of records) {
        if (
            typeof record.title !== "string" ||
            typeof record.message !== "string" ||
            record.clickable !== false ||
            record.supportsReadState !== false
        ) {
            throw new Error(
                "Invalid original informational reminder."
            );
        }
    }

    return Object.freeze({
        informational: records,

        informationalCount: records.length,

        harvestConnected: false
    });
}

const content = buildNotificationContent(
    notificationDefaults
);

const REMINDER_ICONS = [
    "ic_plant_24.svg",
    "ic_recycling_24.svg",
    "ic_bug_24.svg"
];

function createInformationalCard(record, index) {
    const card = element("article", {
        className: "notification-card"
    });

    const icon = element("div", {
        className: "notification-card__icon",
        attrs: {
            "aria-hidden": "true"
        }
    });

    icon.append(
        createIcon(
            REMINDER_ICONS[index] ??
            "ic_notifications_24.svg"
        )
    );

    const body = element("div", {
        className: "notification-card__content"
    });

    body.append(
        element("h3", {
            text: record.title
        }),

        element("p", {
            text: record.message
        })
    );

    card.append(
        icon,
        body
    );

    return card;
}

function createGardenReminders() {
    const panel = element("section", {
        className: "notification-panel",
        attrs: {
            "aria-labelledby": "garden-reminders-title"
        }
    });

    panel.append(
        element("span", {
            className: "eyebrow",
            text: "EVERYDAY ENVIRONMENTAL HABITS"
        }),

        element("h2", {
            text: "Garden Reminders",
            attrs: {
                id: "garden-reminders-title"
            }
        }),

        element("p", {
            text:
                "Read the original RELEAF informational reminders for plant care, waste segregation and pest inspection."
        })
    );

    content.informational.forEach((record, index) => {
        panel.append(
            createInformationalCard(record, index)
        );
    });

    return panel;
}

function createHarvestSchedule() {
    return createHarvestSchedulePanel();
}

export function createNotificationsPage() {
    const layout = createEducationalLayout({
        eyebrow: "STAY CONNECTED TO YOUR GARDEN",

        title: "Notifications and Care Reminders",

        description:
            "Review environmental learning reminders and prepare for your upcoming planting and harvest activities.",

        breadcrumbs: [
            {
                label: "Home",
                activity: "HomeActivity"
            },
            {
                label: "Notifications"
            }
        ],

        meta: [
            `${content.informationalCount} informational reminders`
        ]
    });

    const dashboard = element("div", {
        className: "notification-dashboard"
    });

    dashboard.append(
        createGardenReminders(),
        createHarvestSchedule()
    );

    const actions = element("div", {
        className: "education-related"
    });

    actions.append(
        routeLink(
            "ProfileActivity",
            "Open Profile Dashboard",
            {
                className: "btn btn-primary"
            }
        ),

        routeLink(
            "PlantCareActivity",
            "Explore Plant Care",
            {
                className: "btn btn-secondary"
            }
        ),

        routeLink(
            "HomeActivity",
            "Return to Home",
            {
                className: "btn btn-secondary"
            }
        )
    );

    layout.body.append(
        dashboard,
        actions
    );

    return layout.element;
}
