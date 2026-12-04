/**
 * RELEAF Weather Intelligence
 * Free Open-Meteo endpoints for non-commercial use; attribution is required.
 */

const STORAGE_LOCATION = "releaf.weather.location.v1";
const STORAGE_CACHE = "releaf.weather.cache.v1";
const WEATHER_BASE = "https://api.open-meteo.com/v1/forecast";
const GEOCODING_BASE = "https://geocoding-api.open-meteo.com/v1/search";
const CACHE_TTL = 30 * 60 * 1000;

const ISO_3166_ALPHA2_CODES = Object.freeze(
    "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(" ")
);
let COUNTRY_DISPLAY_NAMES = null;
try {
    COUNTRY_DISPLAY_NAMES = new Intl.DisplayNames(["en"], { type: "region" });
} catch {
    // Country-name filtering is optional on browsers without Intl.DisplayNames.
}
const COUNTRY_NAME_ALIASES = new Map(Object.entries({
    "usa": "US",
    "u s a": "US",
    "united states of america": "US",
    "uk": "GB",
    "britain": "GB",
    "great britain": "GB",
    "turkey": "TR",
    "czech republic": "CZ",
    "ivory coast": "CI",
    "cote d'ivoire": "CI",
    "cote d’ivoire": "CI",
    "burma": "MM",
    "swaziland": "SZ",
    "macedonia": "MK",
    "cape verde": "CV",
    "east timor": "TL",
    "timor leste": "TL",
    "brunei darussalam": "BN",
    "uae": "AE",
    "united arab emirates": "AE",
    "the netherlands": "NL",
    "holland": "NL",
    "russia": "RU",
    "laos": "LA",
    "vietnam": "VN",
    "syria": "SY",
    "tanzania": "TZ",
    "palestine": "PS",
    "micronesia": "FM",
    "republic of the congo": "CG",
    "democratic republic of the congo": "CD",
    "south korea": "KR",
    "north korea": "KP",
    "kosovo": "XK"
}));

export const DEFAULT_WEATHER_LOCATION = Object.freeze({
    name: "Daet",
    admin1: "Camarines Norte",
    country: "Philippines",
    latitude: 14.1122,
    longitude: 122.9553
});

export function readSavedWeatherLocation() {
    try {
        const value = JSON.parse(localStorage.getItem(STORAGE_LOCATION) || "null");
        if (isValidLocation(value)) return value;
    } catch {
        // Corrupt or unavailable browser storage is treated as no saved location.
    }
    return null;
}

export function saveWeatherLocation(location) {
    if (!isValidLocation(location)) {
        throw new TypeError("A valid weather location is required.");
    }
    const normalized = {
        name: String(location.name).slice(0, 100),
        admin1: String(location.admin1 || "").slice(0, 100),
        admin2: String(location.admin2 || "").slice(0, 100),
        admin3: String(location.admin3 || "").slice(0, 100),
        country: String(location.country || "").slice(0, 100),
        latitude: Number(location.latitude),
        longitude: Number(location.longitude)
    };
    try {
        localStorage.setItem(STORAGE_LOCATION, JSON.stringify(normalized));
    } catch {
        // The current page can still use the selected location for this session.
    }
    return normalized;
}

function isValidLocation(location) {
    return Boolean(
        location &&
        typeof location.name === "string" &&
        Number.isFinite(Number(location.latitude)) &&
        Number.isFinite(Number(location.longitude)) &&
        Math.abs(Number(location.latitude)) <= 90 &&
        Math.abs(Number(location.longitude)) <= 180
    );
}

/** Build a readable location label while avoiding repeated administrative names. */
export function formatWeatherLocationLabel(location) {
    if (!location) return "Location unavailable";
    const parts = [location.name, location.admin2, location.admin1, location.country]
        .map(value => String(value || "").trim())
        .filter(Boolean);
    const unique = [];
    const seen = new Set();
    for (const part of parts) {
        const key = normalizeSearchText(part);
        if (!key || seen.has(key)) continue;
        seen.add(key);
        unique.push(part);
    }
    return unique.join(", ") || "Location unavailable";
}

function normalizeSearchText(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLocaleLowerCase()
        .replace(/\s+/g, " ");
}

function countryCodeForQuery(query) {
    const term = normalizeSearchText(query);
    if (!term || term.includes(",")) return "";

    const alias = COUNTRY_NAME_ALIASES.get(term);
    if (alias) return alias;
    if (!COUNTRY_DISPLAY_NAMES) return "";

    for (const code of ISO_3166_ALPHA2_CODES) {
        const displayName = COUNTRY_DISPLAY_NAMES.of(code);
        if (displayName && normalizeSearchText(displayName) === term) return code;
    }
    return "";
}

/**
 * Return a country label only when the complete search term is a recognized
 * country name. This lets the UI explain why a country name needs a city/town.
 */
export function getCountryNameForSearchQuery(query) {
    const code = countryCodeForQuery(query);
    return code
        ? (COUNTRY_DISPLAY_NAMES?.of(code) || String(query || "").trim())
        : "";
}

/**
 * Remove duplicate geocoder entries and rank exact matches first. Philippine
 * matches receive a relevance boost without excluding international results.
 */
function normalizeAdministrativeText(value) {
    return normalizeSearchText(value)
        .replace(/\b(region|province|city|municipality|district)\b/g, "")
        .replace(/[.,]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function distanceKm(a, b) {
    const radians = value => value * Math.PI / 180;
    const dLat = radians(b.latitude - a.latitude);
    const dLon = radians(b.longitude - a.longitude);
    const lat1 = radians(a.latitude);
    const lat2 = radians(b.latitude);
    const h = Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Collapse duplicate geocoder records by geographic identity, not rounded
 * coordinates alone. Administrative divisions protect distinct same-name
 * municipalities; a short distance fallback handles records missing admin2.
 */
export function rankAndDeduplicateLocations(results, query) {
    const term = normalizeSearchText(query);
    const countryQueryCode = countryCodeForQuery(query);
    const candidates = [];

    for (const item of Array.isArray(results) ? results : []) {
        const latitude = Number(item.latitude);
        const longitude = Number(item.longitude);
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
            Math.abs(latitude) > 90 || Math.abs(longitude) > 180) continue;

        const name = String(item.name || query || "").trim();
        if (!name) continue;

        const country = String(item.country || "");
        const countryCode = (
            String(item.country_code || item.countryCode || "").toUpperCase() ||
            countryCodeForQuery(country)
        );
        // A complete country-name query must never resolve to a homonymous
        // locality in a different country (for example, "Japan" in Montenegro).
        if (countryQueryCode && countryCode !== countryQueryCode) continue;

        const admin1 = String(item.admin1 || "");
        const admin2 = String(item.admin2 || "");
        const normalizedName = normalizeSearchText(name);
        const normalizedAdmin1 = normalizeAdministrativeText(admin1);
        const normalizedAdmin2 = normalizeAdministrativeText(admin2);

        const location = {
            name, admin1, admin2, country, countryCode, latitude, longitude
        };

        let score = 0;
        if (normalizedName === term) score += 1000;
        else if (normalizedName.startsWith(term)) score += 500;
        else if (normalizedName.includes(term)) score += 250;
        if (countryQueryCode && countryCode === countryQueryCode) score += 2000;
        else if (countryCode === "PH" || normalizeSearchText(country) === "philippines") score += 200;
        if (String(item.feature_code || "").startsWith("PPL")) score += 20;
        if (normalizedAdmin2) score += 5;
        candidates.push({ location, score, normalizedName, normalizedAdmin1, normalizedAdmin2 });
    }

    candidates.sort((a, b) =>
        b.score - a.score ||
        a.location.name.localeCompare(b.location.name) ||
        a.location.admin2.localeCompare(b.location.admin2)
    );

    const unique = [];
    for (const candidate of candidates) {
        const item = candidate.location;
        const duplicate = unique.some(existing => {
            const other = existing.location;
            if (candidate.normalizedName !== existing.normalizedName) return false;
            if (item.countryCode && other.countryCode &&
                item.countryCode !== other.countryCode) return false;

            // If both records carry admin1, different divisions are distinct.
            if (candidate.normalizedAdmin1 && existing.normalizedAdmin1 &&
                candidate.normalizedAdmin1 !== existing.normalizedAdmin1) return false;

            // admin2 is the strongest municipality identity discriminator.
            if (candidate.normalizedAdmin2 && existing.normalizedAdmin2) {
                return candidate.normalizedAdmin2 === existing.normalizedAdmin2;
            }

            // When admin2 is missing, collapse only geographically near-identical
            // records; never merge distant same-name places.
            return distanceKm(item, other) <= 5;
        });

        if (!duplicate) unique.push(candidate);
    }

    return unique.slice(0, 7).map(entry => entry.location);
}

export async function searchWeatherLocations(query, { signal } = {}) {
    const term = String(query || "").trim();
    if (term.length < 2) return [];

    // A country name is not a city-level gardening location. Do not let the
    // geocoder return a country centroid (or a same-named locality) as if it
    // were a precise place. The page will show country-specific guidance and
    // leave the previously selected forecast untouched.
    if (getCountryNameForSearchQuery(term)) return [];

    const url = new URL(GEOCODING_BASE);
    const params = new URLSearchParams({
        name: term,
        count: "20",
        language: "en",
        format: "json"
    });
    const countryCode = countryCodeForQuery(term);
    if (countryCode) params.set("countryCode", countryCode);
    url.search = params.toString();

    const response = await fetch(url, { signal, headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(`Location search failed (${response.status}).`);
    const data = await response.json();
    return rankAndDeduplicateLocations(data.results, term);
}

function cacheKey(location) {
    return `${Number(location.latitude).toFixed(3)},${Number(location.longitude).toFixed(3)}`;
}

function readCachedWeather(location) {
    try {
        const record = JSON.parse(localStorage.getItem(STORAGE_CACHE) || "null");
        if (record && record.key === cacheKey(location) && record.data) {
            return {
                data: record.data,
                savedAt: Number(record.savedAt) || 0,
                stale: Date.now() - Number(record.savedAt) > CACHE_TTL
            };
        }
    } catch {
        // Ignore unavailable or malformed cache.
    }
    return null;
}

function saveCachedWeather(location, data) {
    try {
        localStorage.setItem(STORAGE_CACHE, JSON.stringify({
            key: cacheKey(location),
            savedAt: Date.now(),
            data
        }));
    } catch {
        // Storage quota or privacy mode must not prevent live weather display.
    }
}

export async function loadWeather(location, { forceRefresh = false, signal } = {}) {
    if (!isValidLocation(location)) throw new TypeError("Choose a valid location first.");

    const cached = readCachedWeather(location);
    if (!forceRefresh && cached && !cached.stale) {
        return { ...cached.data, cached: true, stale: false, savedAt: cached.savedAt };
    }

    const url = new URL(WEATHER_BASE);
    url.search = new URLSearchParams({
        latitude: String(location.latitude),
        longitude: String(location.longitude),
        current: [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "precipitation",
            "rain",
            "showers",
            "weather_code",
            "wind_speed_10m",
            "wind_direction_10m"
        ].join(","),
        hourly: [
            "temperature_2m",
            "precipitation_probability",
            "weather_code"
        ].join(","),
        daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min",
            "precipitation_probability_max",
            "precipitation_sum",
            "uv_index_max",
            "wind_speed_10m_max",
            "sunrise",
            "sunset"
        ].join(","),
        forecast_days: "7",
        timezone: "auto",
        temperature_unit: "celsius",
        wind_speed_unit: "kmh"
    }).toString();

    try {
        const response = await fetch(url, {
            signal,
            headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error(`Weather service returned ${response.status}.`);
        const payload = await response.json();
        if (!payload.current || !payload.hourly || !payload.daily) {
            throw new Error("The weather service returned incomplete forecast data.");
        }
        const result = normalizeForecast(payload, location);
        saveCachedWeather(location, result);
        return { ...result, cached: false, stale: false, savedAt: Date.now() };
    } catch (error) {
        if (cached) {
            return { ...cached.data, cached: true, stale: true, savedAt: cached.savedAt };
        }
        throw error;
    }
}

export function normalizeForecast(payload, location) {
    const current = payload.current;
    const hourly = payload.hourly;
    const daily = payload.daily;
    const currentTime = String(current.time || "");
    const hourlyRows = (hourly.time || []).map((time, index) => ({
        time,
        temperature: hourly.temperature_2m?.[index],
        rainChance: hourly.precipitation_probability?.[index],
        code: hourly.weather_code?.[index]
    }))
        .filter(row => Number.isFinite(row.temperature) && (!currentTime || row.time >= currentTime))
        .slice(0, 24);

    const dailyRows = (daily.time || []).map((date, index) => ({
        date,
        code: daily.weather_code?.[index],
        high: daily.temperature_2m_max?.[index],
        low: daily.temperature_2m_min?.[index],
        rainChance: daily.precipitation_probability_max?.[index],
        precipitation: daily.precipitation_sum?.[index],
        uv: daily.uv_index_max?.[index],
        wind: daily.wind_speed_10m_max?.[index],
        sunrise: daily.sunrise?.[index],
        sunset: daily.sunset?.[index]
    })).slice(0, 7);

    return {
        location: {
            ...location,
            timezone: payload.timezone || "",
            timezoneAbbreviation: payload.timezone_abbreviation || ""
        },
        current: {
            time: current.time,
            temperature: current.temperature_2m,
            humidity: current.relative_humidity_2m,
            feelsLike: current.apparent_temperature,
            precipitation: current.precipitation,
            rain: current.rain,
            showers: current.showers,
            code: current.weather_code,
            wind: current.wind_speed_10m,
            windDirection: current.wind_direction_10m
        },
        hourly: hourlyRows,
        daily: dailyRows,
        units: {
            temperature: payload.current_units?.temperature_2m || "°C",
            wind: payload.current_units?.wind_speed_10m || "km/h"
        },
        source: "Open-Meteo"
    };
}

export function describeWeatherCode(code) {
    const labels = new Map([
        [0, "Clear sky"], [1, "Mainly clear"], [2, "Partly cloudy"], [3, "Overcast"],
        [45, "Fog"], [48, "Depositing rime fog"], [51, "Light drizzle"],
        [53, "Drizzle"], [55, "Dense drizzle"], [56, "Freezing drizzle"],
        [57, "Freezing drizzle"], [61, "Slight rain"], [63, "Rain"],
        [65, "Heavy rain"], [66, "Freezing rain"], [67, "Freezing rain"],
        [71, "Light snow"], [73, "Snow"], [75, "Heavy snow"], [77, "Snow grains"],
        [80, "Rain showers"], [81, "Rain showers"], [82, "Heavy rain showers"],
        [85, "Snow showers"], [86, "Heavy snow showers"], [95, "Thunderstorms"],
        [96, "Thunderstorms with hail"], [99, "Thunderstorms with hail"]
    ]);
    return labels.get(Number(code)) || "Conditions unavailable";
}

export function weatherSymbol(code) {
    const value = Number(code);
    if ([0, 1].includes(value)) return "☀";
    if ([2, 3, 45, 48].includes(value)) return "☁";
    if ([95, 96, 99].includes(value)) return "⛈";
    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(value)) return "🌧";
    if ([71, 73, 75, 77, 85, 86].includes(value)) return "❄";
    return "◌";
}

export function buildGardenWeatherAdvice(weather) {
    const current = weather?.current || {};
    const daily = weather?.daily?.[0] || {};
    const advice = [];
    if (Number(current.precipitation) > 0.5 || Number(daily.rainChance) >= 60) {
        advice.push("Rain is possible or already occurring. Check soil moisture before watering and avoid unnecessary irrigation.");
    }
    if (Number(daily.wind) >= 30 || Number(current.wind) >= 30) {
        advice.push("Winds may be strong. Secure lightweight supports and protect vulnerable seedlings where practical.");
    }
    if (Number(current.humidity) >= 85) {
        advice.push("Humidity is high. Inspect leaves and provide suitable spacing and airflow to help reduce disease-favorable conditions.");
    }
    if (Number(daily.uv) >= 7) {
        advice.push("UV levels may be high. Schedule sensitive garden work during cooler parts of the day and consider appropriate shade for vulnerable plants.");
    }
    if (Number(current.temperature) >= 32) {
        advice.push("It is hot. Monitor soil moisture and plant stress; check the needs of each crop before watering.");
    }
    if (!advice.length) {
        advice.push("Conditions do not trigger a specific weather advisory. Follow each plant's care requirements and check soil moisture before watering.");
    }
    return advice;
}


/**
 * Turn the current conditions and seven-day forecast into practical garden
 * actions. Advice is weather-based, not crop-specific; users should still
 * follow the care requirements for each plant.
 */
export function buildGardenWeatherPlan(weather) {
    const current = weather?.current || {};
    const days = Array.isArray(weather?.daily) ? weather.daily : [];
    const today = days[0] || {};
    const actions = [];
    const add = (id, priority, title, detail, timing = "Today") => {
        if (!actions.some(item => item.id === id)) {
            actions.push({ id, priority, title, detail, timing });
        }
    };

    const rainChance = Number(today.rainChance);
    const precipitation = Number(current.precipitation);
    const wind = Math.max(Number(current.wind) || 0, Number(today.wind) || 0);
    const humidity = Number(current.humidity);
    const uv = Number(today.uv);
    const temperature = Number(current.temperature);
    const high = Number(today.high);
    const low = Number(today.low);
    const weatherCode = Number(today.code);

    if (precipitation > 0.5 || rainChance >= 60) {
        add("water", "high", "Check before watering",
            rainChance >= 85 || precipitation > 2
                ? "Rain is likely or already falling. Check soil moisture and drainage; skip routine watering where the root zone is already moist."
                : "Rain is possible. Check soil moisture before irrigating and avoid watering plants that already have adequate moisture.");
    }
    const dailyPrecipitation = Number(today.precipitation);
    const heavyRainObservedOrForecast =
        (Number.isFinite(dailyPrecipitation) && dailyPrecipitation >= 20) ||
        [65, 82].includes(weatherCode);

    if (heavyRainObservedOrForecast) {
        add("drainage", "high", "Prepare for heavy rain",
            `The forecast indicates substantial rainfall${Number.isFinite(dailyPrecipitation) ? ` (about ${Math.round(dailyPrecipitation)} mm)` : ""}. Clear blocked drains and check that pots and growing areas can shed excess water. Delay applying fertilizer immediately before heavy rain.`);
    }
    if (wind >= 30) {
        add("wind", "high", "Secure exposed plants",
            "Secure lightweight supports, garden tools and loose containers. Protect vulnerable seedlings from strong gusts.");
    } else if (wind >= 20) {
        add("wind", "medium", "Check plant supports",
            "Inspect tall stems, climbing plants and lightweight covers; secure them if the site is exposed.");
    }
    if (humidity >= 85) {
        add("humidity", "medium", "Improve airflow",
            "Inspect leaves for early signs of fungal problems. Avoid crowding plants and water at the soil level where practical.");
    }
    if (uv >= 7) {
        add("uv", "medium", "Avoid peak UV exposure",
            "Schedule sensitive garden work for early morning or late afternoon. Provide appropriate temporary shade for vulnerable plants.");
    }
    if (Math.max(temperature, high) >= 32) {
        add("heat", "high", "Watch for heat stress",
            "Check plants and containers during the hottest part of the day. Maintain suitable mulch and water according to soil moisture and crop needs.");
    }
    if (Number.isFinite(low) && low <= 8) {
        add("cold", "medium", "Protect cold-sensitive plants",
            "Check local overnight lows. Move vulnerable potted plants to shelter and protect sensitive seedlings where appropriate.");
    }

    const suitableDay = days.slice(1).find(day =>
        Number(day.rainChance) < 40 &&
        Number(day.wind) < 25 &&
        Number(day.uv) < 8 &&
        Number(day.high) >= 10 &&
        Number(day.high) <= 31 &&
        ![65, 67, 82, 95, 96, 99].includes(Number(day.code))
    );
    if (suitableDay) {
        add("work-window", "low", "Look ahead for a garden-work window",
            ` ${suitableDay.date} may offer a more suitable window for routine outdoor tasks. Recheck the forecast before starting.`,
            "Next few days");
    }

    if (!actions.length) {
        add("routine", "low", "Continue routine plant care",
            "No strong weather-related action is indicated by the current thresholds. Check soil moisture and follow each plant's specific care guidance.");
    }

    const highPriority = actions.filter(action => action.priority === "high").length;
    const additional = actions.length - highPriority;
    const summary = highPriority
        ? `${highPriority} high-priority ${highPriority === 1 ? "action" : "actions"}${additional ? ` and ${additional} additional ${additional === 1 ? "precaution" : "precautions"}` : ""} for today.`
        : additional
            ? `${additional} additional ${additional === 1 ? "garden action" : "garden actions"} to help plan your work.`
            : "No weather-triggered action is indicated. Use the forecast to plan routine garden care.";

    return { summary, actions, highPriorityCount: highPriority, additionalCount: additional };
}

export function formatWeatherTime(value) {
    if (!value) return "—";
    // Open-Meteo returns wall-clock ISO values in the requested location's
    // timezone (without an offset). Parse those components directly so the
    // visitor's device timezone cannot shift the forecast hour.
    const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    if (match) {
        const [, year, month, day, hour, minute] = match;
        const wallClock = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute)));
        if (Number.isNaN(wallClock.getTime())) return "—";
        return new Intl.DateTimeFormat("en-US", {
            hour: "numeric", minute: "2-digit", timeZone: "UTC"
        }).format(wallClock);
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(date);
}

export function formatWeatherDate(value, options = {}) {
    if (!value) return "—";
    const [year, month, day] = String(value).slice(0, 10).split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day, 12));
    if (Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
        timeZone: "UTC",
        ...options
    }).format(date);
}
