import { createReminderControls } from "./garden-panels.mjs";

/**
 * RELEAF - Harvest Planner and Reminder Preview
 */

import {
    element,
    routeLink
} from "../utils/dom.mjs";

import {
    createHarvestService,
    localToday,
    displayCalendarDate
} from "../services/harvest-service.mjs";

import {
    harvestData
} from "../../data/harvest_data.js";

const harvestService = createHarvestService(
    harvestData
);

export function createHarvestPlanner(plant) {

    const info = harvestService.getHarvestInfo(
        plant.id
    );

    const section = element("section", {

        className: "harvest-planner",

        attrs: {
            id: "harvest-planner",
            "aria-labelledby": "harvest-planner-title"
        }
    });

    const heading = element("div", {
        className: "harvest-planner__heading"
    });

    heading.append(

        element("span", {
            className: "eyebrow",
            text: "PLAN YOUR GROWING JOURNEY"
        }),

        element("h2", {
            text: "Harvest Calculator and Garden Reminders",
            attrs: {
                id: "harvest-planner-title"
            }
        }),

        element("p", {
            text:
                "Choose your planting date to calculate an estimated harvest check using the original RELEAF growth period for this plant."
        })
    );

    const grid = element("div", {
        className: "harvest-planner__grid"
    });

    const form = element("form", {

        className: "harvest-planner__form",

        attrs: {
            novalidate: ""
        }
    });

    const dateField = element("div", {
        className: "field"
    });

    const input = element("input", {

        attrs: {
            id: "harvest-planting-date",
            name: "plantingDate",
            type: "date",
            min: "0001-01-01",
            max: "9999-12-31",
            required: "",
            "aria-describedby": "harvest-date-error"
        }
    });

    input.value = localToday();

    const error = element("p", {

        className: "harvest-planner__error",

        attrs: {
            id: "harvest-date-error",
            role: "alert"
        }
    });

    dateField.append(

        element("label", {
            text: "Select planting date",
            attrs: {
                for: "harvest-planting-date"
            }
        }),

        input,

        error
    );

    const calculate = element("button", {

        className: "btn btn-primary",

        text: "Calculate Harvest Date",

        attrs: {
            type: "submit"
        }
    });

    form.append(

        element("h3", {
            text: plant.name
        }),

        element("p", {

            className: "harvest-planner__estimate",

            text: info.usedFallback

                ? `General fallback estimate: ${info.daysToHarvest} days`

                : `Estimated harvest check: ${info.daysToHarvest} days after planting`
        }),

        dateField,

        calculate
    );

    const result = element("div", {

        className: "harvest-planner__result",

        attrs: {
            "aria-label": "Harvest reminder preview"
        }
    });

    const date = element("p", {

        className: "harvest-planner__date",

        attrs: {
            role: "status",
            "aria-live": "polite"
        }
    });

    const planting = element("p");

    const duration = element("p");

    const guidance = element("p", {
        text: info.harvestDescription
    });

    const reminderLink = routeLink(

        "NotificationActivity",

        "Open Care Reminders",

        {
            className: "btn btn-primary btn-small"
        }
    );

    result.append(

        element("span", {
            className: "education-pill",
            text: "HARVEST DATE PREVIEW"
        }),

        element("h3", {
            text: "Estimated harvest check"
        }),

        date,

        planting,

        duration,

        element("h3", {
            text: "Harvest guidance"
        }),

        guidance,

        reminderLink
    );

    function renderEstimate({ focusError = false } = {}) {

        error.textContent = "";

        try {

            const estimate = harvestService.estimate(
                plant.id,
                input.value
            );

            input.removeAttribute("aria-invalid");

            date.textContent =
                displayCalendarDate(estimate.harvestDate);

            planting.textContent =
                `Planting date: ${displayCalendarDate(estimate.plantingDate)}`;

            duration.textContent =
                `Growth period: ${estimate.daysToHarvest} days`;

            result.hidden = false;

        } catch (cause) {

            input.setAttribute(
                "aria-invalid",
                "true"
            );

            error.textContent =
                cause instanceof Error
                    ? cause.message
                    : "Unable to calculate the harvest date.";

            result.hidden = true;

            if (focusError) {
                input.focus();
            }
        }
    }

    form.addEventListener("submit", event => {

        event.preventDefault();

        renderEstimate({
            focusError: true
        });
    });

    input.addEventListener("change", () => {
        renderEstimate();
    });

    grid.append(
        form,
        result
    );

    section.append(

        heading,

        grid,

        element("p", {

            className: "harvest-planner__notice",

            text:
                "Harvest dates are estimates, not guarantees of crop maturity. Save a reminder to track the selected planting date in your local profile. Reminders are displayed within RELEAF."
        })
    );

    form.append(
        createReminderControls(
            plant,
            input,
            () => renderEstimate()
        )
    );

    renderEstimate();
    return section;
}
