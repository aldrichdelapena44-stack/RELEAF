import { mediaLibrary } from "../services/media-runtime.mjs";
import { purgeSharedJournal } from "../services/shared-account-runtime.mjs";

/**
 * RELEAF - Persistent Garden UI Components
 */

import {
    element,
    routeLink
} from "../utils/dom.mjs";

import {
    gardenAccounts,
    gardenReminders,
    ACCOUNT_DATA_EVENT
} from "../services/garden-runtime.mjs";

import {
    displayCalendarDate
} from "../services/harvest-service.mjs";

import {
    sessionMedia
} from "../services/session-media.mjs";

function button(label, handler, variant = "primary") {
    const node = element("button", {
        className: `btn btn-${variant}`,
        text: label,
        attrs: {
            type: "button"
        }
    });

    node.addEventListener(
        "click",
        handler
    );

    return node;
}

function message(text, className = "garden-message") {
    return element("p", {
        className,
        text
    });
}

function errorText(cause) {
    return cause instanceof Error
        ? cause.message
        : "Unable to update the local garden.";
}

function createStatus() {
    return element("p", {
        className: "garden-message",
        attrs: {
            role: "status",
            "aria-live": "polite",
            tabindex: "-1"
        }
    });
}

function createProfileLink() {
    return routeLink(
        "ProfileActivity",
        "Choose a local profile",
        {
            className: "btn btn-secondary"
        }
    );
}

/*
 * Refresh counters and notification dates while their
 * page is mounted. The shell releases these listeners
 * and timers when the page is removed.
 */

function bindGardenRefresh(panel, render) {
    const controller = new AbortController();

    let previousSignature = null;

    let expectedOwner;
    let ownerCaptured = false;

    function refresh(force = false) {
        try {
            const snapshot =
                gardenReminders.snapshot();

            if (!ownerCaptured) {
                expectedOwner = snapshot.ownerId;
                ownerCaptured = true;
            }

            if (snapshot.ownerId !== expectedOwner) {
                throw new Error(
                    "The active profile changed. Reopen this page."
                );
            }

            const signature =
                JSON.stringify(snapshot);

            if (
                !force &&
                signature === previousSignature
            ) {
                return;
            }

            render(snapshot, null);

            previousSignature = signature;

        } catch (cause) {
            previousSignature = null;

            render(null, errorText(cause));
        }
    }

    const timer = window.setInterval(
        () => refresh(),
        30000
    );

    window.addEventListener(
        "focus",
        () => refresh(),
        {
            signal: controller.signal
        }
    );

    window.addEventListener(
        "storage",
        () => refresh(),
        {
            signal: controller.signal
        }
    );

    window.addEventListener(ACCOUNT_DATA_EVENT, () => refresh(), {
        signal: controller.signal
    });

    document.addEventListener(
        "visibilitychange",
        () => {
            if (!document.hidden) {
                refresh();
            }
        },
        {
            signal: controller.signal
        }
    );

    panel.setAttribute(
        "data-garden-live",
        ""
    );

    panel.gardenDestroy = () => {
        controller.abort();

        window.clearInterval(timer);
    };

    refresh(true);

    return () => refresh(true);
}

/* =========================================================
   1. SAVE AND MANAGE PLANT REMINDERS
   ========================================================= */

export function createReminderControls(
    plant,
    input,
    recalculate
) {
    const panel = element("div", {
        className: "garden-reminder-controls"
    });

    const status = createStatus();

    const savedDetails = message("");

    let ownerId = null;
    let savedRecord = null;

    const save = button(
        "Save Garden Reminder",
        () => {
            try {
                const record = gardenReminders.save(
                    ownerId,
                    plant.id,
                    input.value
                );

                recalculate();

                refresh();

                status.textContent =
                    `Reminder saved. Expected harvest check: ${displayCalendarDate(record.harvestDate)}.`;

            } catch (cause) {
                status.textContent =
                    errorText(cause);
            }
        }
    );

    const remove = button(
        "Remove Reminder",
        () => {
            if (!savedRecord) {
                return;
            }

            if (!window.confirm(
                `Remove the saved reminder for ${plant.name}?`
            )) {
                return;
            }

            try {
                gardenReminders.remove(
                    ownerId,
                    plant.id,
                    savedRecord.harvestDate
                );

                refresh();

                status.textContent =
                    "Garden reminder removed.";

            } catch (cause) {
                status.textContent =
                    errorText(cause);
            }
        },
        "secondary"
    );

    const chooseProfile = createProfileLink();

    panel.append(
        save,
        remove,
        savedDetails,
        chooseProfile,
        status
    );

    let initialized = false;

    const refresh = bindGardenRefresh(
        panel,
        (snapshot, error) => {
            ownerId = snapshot?.ownerId ?? null;

            savedRecord = snapshot?.records.find(
                record => record.plantId === plant.id
            ) ?? null;

            save.disabled =
                Boolean(error) || !ownerId;

            remove.hidden =
                !savedRecord || Boolean(error);

            chooseProfile.hidden =
                Boolean(ownerId);

            save.textContent = savedRecord
                ? "Update Garden Reminder"
                : "Save Garden Reminder";

            if (
                !initialized &&
                savedRecord
            ) {
                input.value =
                    savedRecord.plantingDate;

                recalculate();
            }

            initialized = true;

            savedDetails.textContent = error
                ? error

                : !ownerId

                    ? "Choose a User, Admin or guest profile to save reminders."

                    : savedRecord

                        ? `Saved planting date: ${displayCalendarDate(savedRecord.plantingDate)}. Expected harvest check: ${displayCalendarDate(savedRecord.harvestDate)}.`

                        : "No saved reminder for this plant.";
        }
    );

    return panel;
}

/* =========================================================
   2. LIVE PROFILE GARDEN ACTIVITY
   ========================================================= */

export function createGardenActivityPanel() {
    const panel = element("section", {
        className: "profile-panel"
    });

    const grid = element("div", {
        className: "garden-activity-grid"
    });

    const planted = element("strong", {
        text: "-"
    });

    const harvest = element("strong", {
        text: "-"
    });

    for (const [title, value, description] of [
        [
            "Planted Plants",
            planted,
            "Distinct plants with saved planting dates."
        ],
        [
            "Plants to Harvest",
            harvest,
            "Plants whose expected harvest-check date has arrived."
        ]
    ]) {
        const card = element("article", {
            className: "garden-activity-card"
        });

        card.append(
            element("h3", { text: title }),

            value,

            message(description)
        );

        grid.append(card);
    }

    const status = createStatus();

    panel.append(
        element("h2", {
            text: "Garden Activity"
        }),

        grid,

        status,

        routeLink(
            "NotificationActivity",
            "Open Care Reminders",
            {
                className: "btn btn-primary"
            }
        )
    );

    bindGardenRefresh(
        panel,
        (snapshot, error) => {
            const available =
                Boolean(snapshot?.ownerId);

            planted.textContent = available
                ? String(snapshot.plantedCount)
                : "-";

            harvest.textContent = available
                ? String(snapshot.harvestDueCount)
                : "-";

            status.textContent = error

                ? error

                : available

                    ? "Counts reflect the current local profile and saved harvest schedule."

                    : "Choose a local account or guest profile to track garden activity.";
        }
    );

    return panel;
}

/* =========================================================
   3. PERSISTENT HARVEST NOTIFICATIONS
   ========================================================= */

export function createHarvestSchedulePanel() {
    const panel = element("section", {
        className: "notification-panel"
    });

    const status = createStatus();

    const list = element("div", {
        className: "garden-schedule-list"
    });

    let ownerId = null;

    const markAll = button(
        "Mark all as read",
        () => {
            try {
                gardenReminders.markAllRead(
                    ownerId
                );

                refresh();

                status.focus({
                    preventScroll: true
                });

            } catch (cause) {
                status.textContent =
                    errorText(cause);
            }
        },
        "secondary"
    );

    function createRecord(record, currentOwner) {
        const card = element("article", {
            className:
                "garden-schedule-card" +
                (record.read
                    ? " garden-schedule-card--read"
                    : ""),

            attrs: {
                "data-plant-id": record.plantId
            }
        });

        const heading = element("div", {
            className: "garden-schedule-card__heading"
        });

        heading.append(
            element("img", {
                attrs: {
                    src: `./${record.image}`,
                    alt: "",
                    loading: "lazy"
                }
            }),

            element("h3", {
                text: record.plantName
            })
        );

        const readButton = button(
            record.read ? "Read" : "Mark as read",
            () => {
                try {
                    gardenReminders.markRead(
                        currentOwner,
                        record.plantId,
                        record.harvestDate
                    );

                    refresh();

                    status.focus({
                        preventScroll: true
                    });

                } catch (cause) {
                    status.textContent =
                        errorText(cause);
                }
            },
            "secondary"
        );

        readButton.disabled = record.read;

        const remove = button(
            "Remove Reminder",
            () => {
                if (!window.confirm(
                    `Remove the reminder for ${record.plantName}?`
                )) {
                    return;
                }

                try {
                    gardenReminders.remove(
                        currentOwner,
                        record.plantId,
                        record.harvestDate
                    );

                    refresh();

                    status.focus({
                        preventScroll: true
                    });

                } catch (cause) {
                    status.textContent =
                        errorText(cause);
                }
            },
            "secondary"
        );

        card.append(
            heading,

            element("span", {
                className: "education-pill",
                text: record.due
                    ? "Harvest check due"
                    : "Upcoming harvest"
            }),

            element("strong", {
                className: "garden-schedule-date",
                text: displayCalendarDate(
                    record.harvestDate
                )
            }),

            message(
                `Planted on ${displayCalendarDate(record.plantingDate)}`
            ),

            message(
                record.read
                    ? "Read notification"
                    : "Unread notification"
            ),

            readButton,

            routeLink(
                "PlantDetailActivity",
                "Edit Planting Date",
                {
                    className: "btn btn-primary",
                    params: {
                        id: record.plantId
                    }
                }
            ),

            remove
        );

        return card;
    }

    panel.append(
        element("span", {
            className: "eyebrow",
            text: "PLAN YOUR NEXT HARVEST"
        }),

        element("h2", {
            text: "Harvest Schedule"
        }),

        markAll,
        status,
        list,

        routeLink(
            "PlantInformationActivity",
            "Browse Plant Profiles",
            {
                className: "btn btn-primary"
            }
        ),

        message(
            "Harvest checks are estimates. Notifications are available inside RELEAF and do not run as background operating-system alarms."
        )
    );

    const refresh = bindGardenRefresh(
        panel,
        (snapshot, error) => {
            ownerId = snapshot?.ownerId ?? null;

            markAll.disabled =
                Boolean(error) ||
                !snapshot?.unreadCount;

            list.replaceChildren();

            markAll.textContent =
                snapshot?.records.length &&
                snapshot.unreadCount === 0

                    ? "All harvest reminders read"

                    : "Mark all as read";

            if (error) {
                status.textContent = error;
                return;
            }

            if (!ownerId) {
                status.textContent =
                    "Choose a profile to view saved harvest reminders.";

                list.append(
                    createProfileLink()
                );

                return;
            }

            status.textContent =
                `${snapshot.records.length} saved reminders | ${snapshot.unreadCount} unread`;

            if (!snapshot.records.length) {
                list.append(
                    message(
                        "Set a planting date on a plant profile to see its expected harvest date here."
                    )
                );

                return;
            }

            list.append(
                ...snapshot.records.map(record =>
                    createRecord(
                        record,
                        ownerId
                    )
                )
            );
        }
    );

    return panel;
}

/* =========================================================
   4. CONFIRMED ACTIVE PROFILE RESET
   ========================================================= */

export function createProfileReset(profile) {
    const panel = element("section", {
        className: "garden-reset"
    });

    const status = createStatus();
    let pendingSyncCleanup = null;

    const reset = button(
        "Clear This Profile Data",

        async () => {
            if (pendingSyncCleanup) {
                reset.disabled = true;
                status.textContent = "Finishing this profile's local sync cleanup...";
                try {
                    await purgeSharedJournal(pendingSyncCleanup);
                    pendingSyncCleanup = null;
                    sessionMedia.clear();
                    window.location.hash = "#/welcome";
                } catch (cause) {
                    status.textContent = "The profile was removed, but its local sync history still needs cleanup. " + errorText(cause);
                    reset.disabled = false;
                }
                return;
            }
            const ownerId = profile.accountId;

            if (!ownerId) {
                status.textContent =
                    "No active local profile.";
                return;
            }

            let current;

            try {
                current = gardenAccounts.getProfile();

                if (current.accountId !== ownerId) {
                    throw new Error(
                        "The active profile changed. Reopen Profile."
                    );
                }
            } catch (cause) {
                status.textContent =
                    errorText(cause);

                return;
            }

            const warning = current.guest

                ? "Delete the shared guest garden reminders and saved guest media?"

                : `Permanently delete ${current.name}'s local account, garden reminders, saved RELEAF media and local sync history? Shared server data and other accounts will remain intact.`;

            if (!window.confirm(warning)) {
                return;
            }

            reset.disabled = true;

            status.textContent =
                "Removing this profile's local data...";

            let mediaCleared = false;
            let profileCleared = false;

            try {
                await mediaLibrary.clearOwner(
                    ownerId
                );

                mediaCleared = true;

                gardenAccounts.resetActive(
                    ownerId
                );
                profileCleared = true;

                await purgeSharedJournal(ownerId);

                sessionMedia.clear();

                window.location.hash =
                    "#/welcome";

            } catch (cause) {
                if (profileCleared) {
                    pendingSyncCleanup = ownerId;
                    reset.textContent = "Retry sync cleanup";
                    status.textContent = "Your local profile, reminders and saved media were removed, but local sync history cleanup could not finish. " + errorText(cause);
                } else status.textContent = mediaCleared

                    ? "Saved media was removed, but the remaining profile reset could not finish. " + errorText(cause)

                    : errorText(cause);

                reset.disabled = false;
            }
        },

        "secondary"
    );

    reset.disabled =
        !profile.accountId ||
        Boolean(profile.storageUnavailable);

    panel.append(
        element("h3", {
            text: "Local Data Reset"
        }),

        message(
            "Permanently removes this local profile, its garden reminders, saved RELEAF photos and videos, and local sync history. Shared server data, other local accounts and original device files are preserved."
        ),

        reset,
        status
    );

    return panel;
}
