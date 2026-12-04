/**
 * RELEAF - Harvest Calculation Service
 *
 * Calendar-date arithmetic is independent of the
 * browser timezone and daylight-saving transitions.
 */

function formatCalendarDate(date) {

    const year = date.getUTCFullYear();

    if (year < 1 || year > 9999) {
        throw new RangeError("Date is outside the supported calendar range.");
    }

    return [
        String(year).padStart(4, "0"),
        String(date.getUTCMonth() + 1).padStart(2, "0"),
        String(date.getUTCDate()).padStart(2, "0")
    ].join("-");
}

function parseCalendarDate(value) {

    if (
        typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        throw new Error("Please select a valid planting date.");
    }

    const [year, month, day] =
        value.split("-").map(Number);

    if (year < 1 || year > 9999) {
        throw new Error("Please select a valid planting year.");
    }

    const date = new Date(0);

    date.setUTCHours(0, 0, 0, 0);

    date.setUTCFullYear(
        year,
        month - 1,
        day
    );

    if (
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
    ) {
        throw new Error("Please select a valid calendar date.");
    }

    return date;
}

export function addCalendarDays(value, days) {

    if (!Number.isInteger(days) || days < 0) {
        throw new RangeError("Harvest duration must be a nonnegative integer.");
    }

    const date = parseCalendarDate(value);

    date.setUTCDate(
        date.getUTCDate() + days
    );

    if (!Number.isFinite(date.getTime())) {
        throw new RangeError("Calculated date is invalid.");
    }

    return formatCalendarDate(date);
}

export function localToday(date = new Date()) {

    return [
        String(date.getFullYear()).padStart(4, "0"),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
}

export function displayCalendarDate(value) {

    return new Intl.DateTimeFormat("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC"
    }).format(
        parseCalendarDate(value)
    );
}

function validateHarvestRecord(record) {

    if (
        !record ||
        !Number.isInteger(record.daysToHarvest) ||
        record.daysToHarvest <= 0 ||
        typeof record.harvestDescription !== "string" ||
        !record.harvestDescription.trim()
    ) {
        throw new Error("Invalid original harvest record.");
    }

    return record;
}

export function createHarvestService(dataset) {

    if (!Array.isArray(dataset?.records)) {
        throw new Error("Harvest records are missing.");
    }

    const records = new Map();

    for (const record of dataset.records) {

        validateHarvestRecord(record);

        if (
            typeof record.id !== "string" ||
            !record.id ||
            records.has(record.id)
        ) {
            throw new Error("Invalid or duplicate harvest record ID.");
        }

        records.set(record.id, record);
    }

    const fallback = validateHarvestRecord(
        dataset.fallback
    );

    function getHarvestInfo(plantId) {

        const record = records.get(plantId);

        return Object.freeze({

            daysToHarvest:
                (record ?? fallback).daysToHarvest,

            harvestDescription:
                (record ?? fallback).harvestDescription,

            usedFallback: !record
        });
    }

    function estimate(plantId, plantingDate) {

        const info = getHarvestInfo(plantId);

        return Object.freeze({

            plantId,

            plantingDate,

            harvestDate: addCalendarDays(
                plantingDate,
                info.daysToHarvest
            ),

            ...info
        });
    }

    return Object.freeze({

        count: records.size,

        getHarvestInfo,

        estimate
    });
}
