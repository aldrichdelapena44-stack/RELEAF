import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
    buildGardenWeatherAdvice,
    buildGardenWeatherPlan,
    describeWeatherCode,
    weatherSymbol,
    rankAndDeduplicateLocations,
    normalizeForecast,
    formatWeatherLocationLabel,
    formatWeatherTime,
    getCountryNameForSearchQuery,
    searchWeatherLocations
} from "../js/services/weather-service.mjs";

import { hrefFor, matchRoute } from "../js/core/router.mjs";
import { TOP_NAVIGATION } from "../js/config/navigation.mjs";

test("Weather is a registered route and resolves through the shared router", () => {
    const href = hrefFor("WeatherActivity");
    assert.equal(href, "#/weather");
    const result = matchRoute(href);
    assert.equal(result.kind, "route");
    assert.equal(result.route.activity, "WeatherActivity");
});

test("Weather shortcut is placed beside Guides & FAQ in the main navigation", () => {
    assert.deepEqual(
        TOP_NAVIGATION.slice(-2).map(group => group.label),
        ["Guides & FAQ", "Weather"]
    );
    assert.equal(TOP_NAVIGATION.at(-1).links[0].activity, "WeatherActivity");
});

test("Weather appears as a direct header shortcut rather than a dropdown", () => {
    const source = readFileSync(
        new URL("../js/components/navigation.mjs", import.meta.url),
        "utf8"
    );
    assert.match(source, /\["home",\s*"weather"\]\.includes\(group\.id\)/);
});

test("Weather codes produce readable condition labels and symbols", () => {
    assert.equal(describeWeatherCode(61), "Slight rain");
    assert.equal(describeWeatherCode(95), "Thunderstorms");
    assert.equal(describeWeatherCode(999), "Conditions unavailable");
    assert.equal(weatherSymbol(95), "⛈");
});

test("Garden advice responds to rain, wind, humidity, UV and heat conditions", () => {
    const advice = buildGardenWeatherAdvice({
        current: {
            precipitation: 1,
            humidity: 90,
            wind: 34,
            temperature: 34
        },
        daily: [{ rainChance: 80, wind: 34, uv: 9 }]
    });
    assert.ok(advice.length >= 4);
    assert.ok(advice.some(item => /soil moisture/i.test(item)));
    assert.ok(advice.some(item => /winds may be strong/i.test(item)));
    assert.ok(advice.some(item => /humidity is high/i.test(item)));
    assert.ok(advice.some(item => /UV levels may be high/i.test(item)));
});

test("Homepage weather preview is placed immediately after the topic ticker", () => {
    const source = readFileSync(
        new URL("../js/pages/home/home-page.mjs", import.meta.url),
        "utf8"
    );
    assert.match(source, /marquee,\s*weatherPreview\.element,\s*explore/);
});

test("Production CSP permits only the required Open-Meteo weather endpoints", () => {
    const source = readFileSync(
        new URL("../build/production-release.cjs", import.meta.url),
        "utf8"
    );
    assert.match(source, /connect-src 'self' https:\/\/api\.open-meteo\.com https:\/\/geocoding-api\.open-meteo\.com/);
});


test("Location search removes duplicate Daet geocoder entries and ranks Philippine exact matches first", () => {
    const results = rankAndDeduplicateLocations([
        { name: "Daet", admin1: "Bicol Region", country: "Philippines", country_code: "PH", latitude: 14.1122, longitude: 122.9553 },
        { name: "Daet", admin1: "Bicol Region", country: "Philippines", country_code: "PH", latitude: 14.1122, longitude: 122.9553 },
        { name: "Daetan", admin1: "Gyeongsangbuk-do", country: "South Korea", country_code: "KR", latitude: 36.1, longitude: 128.2 },
        { name: "Daet", admin1: "Other Province", country: "Philippines", country_code: "PH", latitude: 13.5, longitude: 122.1 }
    ], "Daet");

    assert.equal(results.length, 3);
    assert.equal(results[0].name, "Daet");
    assert.equal(results[0].countryCode, "PH");
    assert.equal(results[0].latitude, 14.1122);
});

test("Location ranking keeps distinct international matches available after Philippine matches", () => {
    const results = rankAndDeduplicateLocations([
        { name: "Daetan", country: "South Korea", country_code: "KR", latitude: 36.1, longitude: 128.2 },
        { name: "Daet", country: "Philippines", country_code: "PH", latitude: 14.1122, longitude: 122.9553 }
    ], "Daet");
    assert.equal(results.length, 2);
    assert.equal(results[0].countryCode, "PH");
    assert.equal(results[1].countryCode, "KR");
});

test("Country-name searches prioritize the matching country and exclude foreign homonyms", () => {
    const results = rankAndDeduplicateLocations([
        {
            name: "Japan", admin1: "Andrijevica", admin2: "Andrijevica",
            country: "Montenegro", country_code: "ME", latitude: 42.7333, longitude: 19.8
        },
        {
            name: "Tokyo", admin1: "Tokyo", admin2: "Tokyo",
            country: "Japan", country_code: "JP", latitude: 35.6762, longitude: 139.6503
        }
    ], "Japan");

    assert.equal(results.length, 1);
    assert.equal(results[0].name, "Tokyo");
    assert.equal(results[0].countryCode, "JP");
    assert.equal(getCountryNameForSearchQuery("Japan"), "Japan");
});

test("Country-name searches never return a same-named locality outside that country", () => {
    const results = rankAndDeduplicateLocations([
        {
            name: "Japan", admin1: "Andrijevica", admin2: "Andrijevica",
            country: "Montenegro", country_code: "ME", latitude: 42.7333, longitude: 19.8
        }
    ], "Japan");

    assert.deepEqual(results, []);
});

test("Explicit city-country qualifiers remain available for same-named localities", () => {
    const results = rankAndDeduplicateLocations([
        {
            name: "Japan", admin1: "Andrijevica", admin2: "Andrijevica",
            country: "Montenegro", country_code: "ME", latitude: 42.7333, longitude: 19.8
        }
    ], "Japan, Montenegro");

    assert.equal(results.length, 1);
    assert.equal(results[0].countryCode, "ME");
    assert.equal(getCountryNameForSearchQuery("Japan, Montenegro"), "");
});

test("Country-only searches stop before geocoding and cannot select a country centroid", async () => {
    const originalFetch = globalThis.fetch;
    let fetchCalls = 0;
    globalThis.fetch = async () => {
        fetchCalls += 1;
        throw new Error("Country-only searches must not call the geocoder.");
    };

    try {
        const results = await searchWeatherLocations("Japan");
        assert.deepEqual(results, []);
        assert.equal(fetchCalls, 0);
        assert.equal(getCountryNameForSearchQuery("Japan"), "Japan");
    } finally {
        globalThis.fetch = originalFetch;
    }
});

test("Explicit city-country searches still use the geocoder", async () => {
    const originalFetch = globalThis.fetch;
    let requestedUrl;
    globalThis.fetch = async input => {
        requestedUrl = new URL(input);
        return {
            ok: true,
            json: async () => ({
                results: [{
                    name: "Tokyo", admin1: "Tokyo", admin2: "Tokyo",
                    country: "Japan", country_code: "JP",
                    latitude: 35.6762, longitude: 139.6503
                }]
            })
        };
    };

    try {
        const results = await searchWeatherLocations("Tokyo, Japan");
        assert.equal(requestedUrl.searchParams.get("name"), "Tokyo, Japan");
        assert.equal(results.length, 1);
        assert.equal(results[0].name, "Tokyo");
        assert.equal(results[0].countryCode, "JP");
    } finally {
        globalThis.fetch = originalFetch;
    }
});

test("Hourly forecast starts at the current local hour and contains up to 24 upcoming hours", () => {
    const times = Array.from({ length: 48 }, (_, index) => {
        const date = new Date(Date.UTC(2026, 10, 29, index));
        return date.toISOString().slice(0, 16);
    });
    const payload = {
        timezone: "Asia/Manila",
        current: {
            time: times[11], temperature_2m: 25, relative_humidity_2m: 90,
            apparent_temperature: 28, precipitation: 0, rain: 0, showers: 0,
            weather_code: 51, wind_speed_10m: 19, wind_direction_10m: 90
        },
        hourly: {
            time: times,
            temperature_2m: times.map((_, index) => 20 + index),
            precipitation_probability: times.map(() => 30),
            weather_code: times.map(() => 2)
        },
        daily: {
            time: ["2026-11-29"], weather_code: [51], temperature_2m_max: [29],
            temperature_2m_min: [24], precipitation_probability_max: [80],
            uv_index_max: [7], wind_speed_10m_max: [20], sunrise: ["06:00"], sunset: ["17:30"]
        }
    };
    const result = normalizeForecast(payload, {
        name: "Daet", country: "Philippines", latitude: 14.1122, longitude: 122.9553
    });
    assert.equal(result.hourly.length, 24);
    assert.equal(result.hourly[0].time, times[11]);
    assert.equal(result.hourly.at(-1).time, times[34]);
});

test("Weather page renders all 24 hourly cards in a keyboard-scrollable region", () => {
    const source = readFileSync(new URL("../js/pages/weather/weather-page.mjs", import.meta.url), "utf8");
    assert.match(source, /hourly\.slice\(0, 24\)/);
    assert.match(source, /aria-label": "Next 24 hours of weather"/);
    assert.match(source, /Scroll horizontally to view all 24 hours/);
});

test("Weather dashboard uses readable dark-card text and displays source plus retrieval time", () => {
    const css = readFileSync(new URL("../css/pages/weather.css", import.meta.url), "utf8");
    const page = readFileSync(new URL("../js/pages/weather/weather-page.mjs", import.meta.url), "utf8");
    assert.match(css, /\.weather-current h2\s*\{[^}]*color:\s*#F5F7EF/s);
    assert.match(css, /\.weather-current__reading h3\s*\{[^}]*color:\s*#F5F7EF/s);
    assert.match(page, /Weather data:/);
    assert.match(page, /Last retrieved:/);
    assert.match(page, /Forecast time zone:/);
});

test("Location deduplication uses administrative identity when duplicate coordinates vary", () => {
    const results = rankAndDeduplicateLocations([
        { name: "Daet", admin1: "Bicol Region", admin2: "Camarines Norte", country: "Philippines", country_code: "PH", latitude: 14.1122, longitude: 122.9553 },
        { name: "Daet", admin1: "Bicol Region", admin2: "Camarines Norte", country: "Philippines", country_code: "PH", latitude: 14.1128, longitude: 122.9558 },
        { name: "Daet", admin1: "Other Region", admin2: "Other Province", country: "Philippines", country_code: "PH", latitude: 13.5, longitude: 122.1 },
        { name: "Daet", admin1: "Bicol Region", admin2: "Camarines Norte", country: "Philippines", country_code: "PH", latitude: 14.1122, longitude: 122.9553 }
    ], "Daet");

    assert.equal(results.length, 2);
    assert.equal(results[0].name, "Daet");
    assert.equal(results[0].admin2, "Camarines Norte");
});

test("Location deduplication preserves same-name places in different countries or distant regions", () => {
    const results = rankAndDeduplicateLocations([
        { name: "Daet", admin1: "Bicol Region", admin2: "Camarines Norte", country: "Philippines", country_code: "PH", latitude: 14.1122, longitude: 122.9553 },
        { name: "Daet", admin1: "Gyeongsangbuk-do", admin2: "Some County", country: "South Korea", country_code: "KR", latitude: 36.1, longitude: 128.2 }
    ], "Daet");

    assert.equal(results.length, 2);
    assert.equal(results[0].countryCode, "PH");
    assert.equal(results[1].countryCode, "KR");
});

test("Weather location labels include municipality province region and country when available", () => {
    const source = readFileSync(new URL("../js/pages/weather/weather-page.mjs", import.meta.url), "utf8");
    assert.match(source, /formatWeatherLocationLabel\(weather\.location\)/);
    assert.match(source, /formatWeatherLocationLabel\(location\)/);
});



test("Saved weather locations preserve province and additional administrative divisions", () => {
    const source = readFileSync(new URL("../js/services/weather-service.mjs", import.meta.url), "utf8");
    assert.match(source, /admin2:\s*String\(location\.admin2 \|\| ""\)/);
    assert.match(source, /admin3:\s*String\(location\.admin3 \|\| ""\)/);
});

test("Weather location labels display municipality, province, region and country without duplicates", () => {
    const source = readFileSync(new URL("../js/services/weather-service.mjs", import.meta.url), "utf8");
    assert.match(source, /export function formatWeatherLocationLabel/);
    assert.match(source, /location\.admin2, location\.admin1, location\.country/);
    assert.match(source, /seen\.has\(key\)/);
});

test("Hourly labels use provider local wall-clock time and do not shift with the visitor timezone", () => {
    const source = readFileSync(new URL("../js/services/weather-service.mjs", import.meta.url), "utf8");
    assert.match(source, /Open-Meteo returns wall-clock ISO values/);
    assert.match(source, /timeZone:\s*"UTC"/);
    const page = readFileSync(new URL("../js/pages/weather/weather-page.mjs", import.meta.url), "utf8");
    assert.match(page, /formatWeatherTime\(row\.time\)/);
});

test("Seven-day forecast cards expose daily maximum wind and UV guidance", () => {
    const source = readFileSync(new URL("../js/pages/weather/weather-page.mjs", import.meta.url), "utf8");
    assert.match(source, /Wind \$\{Math\.round\(row\.wind\)\} km\/h/);
    assert.match(source, /UV \$\{Math\.round\(row\.uv\)\}/);
});

test("Weather search result labels and selected dashboard headings share the same formatter", () => {
    const source = readFileSync(new URL("../js/pages/weather/weather-page.mjs", import.meta.url), "utf8");
    assert.equal((source.match(/formatWeatherLocationLabel\(/g) || []).length, 2);
});


test("Daet location label includes Camarines Norte and Bicol Region in the correct order", () => {
    assert.equal(
        formatWeatherLocationLabel({
            name: "Daet", admin2: "Camarines Norte", admin1: "Bicol Region", country: "Philippines"
        }),
        "Daet, Camarines Norte, Bicol Region, Philippines"
    );
});

test("Location labels do not repeat identical administrative divisions", () => {
    assert.equal(
        formatWeatherLocationLabel({
            name: "Daet", admin2: "Bicol Region", admin1: "Bicol Region", country: "Philippines"
        }),
        "Daet, Bicol Region, Philippines"
    );
});

test("Hourly wall-clock labels preserve the provider hour regardless of device timezone", () => {
    assert.equal(formatWeatherTime("2026-11-29T21:00"), "9:00 PM");
    assert.equal(formatWeatherTime("2026-11-30T00:00"), "12:00 AM");
    assert.equal(formatWeatherTime("not-a-date"), "—");
});


test("Country-only location searches explain that a city or town is required", () => {
    const page = readFileSync(new URL("../js/pages/weather/weather-page.mjs", import.meta.url), "utf8");
    assert.match(page, /getCountryNameForSearchQuery\(query\)/);
    assert.match(page, /is a country\. Search for a city or town within/);
});

test("PAGASA resources point to official HTTPS destinations with clear warning categories", async () => {
    const { PAGASA_OFFICIAL_SOURCES } = await import("../js/pages/weather/weather-page.mjs");
    assert.deepEqual(
        PAGASA_OFFICIAL_SOURCES.map(source => source.id),
        [
            "weather-advisories",
            "tropical-cyclone-bulletins",
            "rainfall-thunderstorm-warnings",
            "farm-weather-forecast"
        ]
    );
    for (const source of PAGASA_OFFICIAL_SOURCES) {
        const url = new URL(source.href);
        assert.equal(url.protocol, "https:");
        assert.equal(url.hostname, "www.pagasa.dost.gov.ph");
        assert.ok(source.title.length > 0);
        assert.ok(source.description.length > 0);
    }
});

test("PAGASA links open safely in a new tab and disclose their destination accessibly", () => {
    const page = readFileSync(new URL("../js/pages/weather/weather-page.mjs", import.meta.url), "utf8");
    assert.match(page, /target:\s*"_blank"/);
    assert.match(page, /rel:\s*"noopener noreferrer"/);
    assert.match(page, /referrerpolicy:\s*"no-referrer"/);
    assert.match(page, /Opens in a new tab/);
    assert.match(page, /data-pagasa-source/);
    assert.match(page, /role:\s*"group",\s*"aria-label":\s*"Official PAGASA resources"/);
    assert.doesNotMatch(page, /role:\s*"listitem"/);
});

test("Weather page distinguishes Open-Meteo garden forecasts from official PAGASA warnings", () => {
    const page = readFileSync(new URL("../js/pages/weather/weather-page.mjs", import.meta.url), "utf8");
    assert.match(page, /RELEAF's garden forecast uses Open-Meteo data/);
    assert.match(page, /not an official warning feed/);
    assert.match(page, /local disaster risk reduction and management office/);
    assert.match(page, /OFFICIAL DOST-PAGASA SOURCES/);
});

test("PAGASA resource cards retain responsive botanical styling and visible keyboard focus", () => {
    const css = readFileSync(new URL("../css/pages/weather.css", import.meta.url), "utf8");
    assert.match(css, /\.weather-advisory-links__sources\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
    assert.match(css, /\.weather-advisory-source:focus-visible\s*\{[^}]*outline:/s);
    assert.match(css, /\.weather-advisory-source__title\s*\{[^}]*color:\s*var\(--color-primary\)/s);
    assert.match(css, /@media \(max-width: 600px\) \{\s*\.weather-advisory-links__sources \{\s*grid-template-columns:\s*1fr;/s);
});


test("Garden intelligence creates rain, drainage, airflow, UV, heat and cold actions from forecast data", () => {
    const plan = buildGardenWeatherPlan({
        current: { precipitation: 1.2, humidity: 90, wind: 12, temperature: 34 },
        daily: [
            { date: "2026-11-30", rainChance: 95, precipitation: 28, wind: 34, uv: 9, high: 35, low: 7, code: 82 },
            { date: "2026-12-01", rainChance: 10, wind: 12, uv: 3, high: 25, low: 18, code: 1 }
        ]
    });
    const ids = plan.actions.map(action => action.id);
    for (const id of ["water", "drainage", "wind", "humidity", "uv", "heat", "cold", "work-window"]) {
        assert.ok(ids.includes(id), `Expected ${id} action`);
    }
    assert.equal(plan.highPriorityCount, 4);
    assert.equal(plan.additionalCount, 4);
    assert.match(plan.summary, /4 high-priority actions and 4 additional precautions/i);
});

test("Garden intelligence suggests a suitable future work window only from qualifying forecast days", () => {
    const plan = buildGardenWeatherPlan({
        current: { precipitation: 0, humidity: 60, wind: 8, temperature: 24 },
        daily: [
            { date: "2026-11-30", rainChance: 10, wind: 8, uv: 3, high: 25, low: 18, code: 1 },
            { date: "2026-12-01", rainChance: 20, wind: 14, uv: 4, high: 27, low: 19, code: 2 }
        ]
    });
    assert.ok(plan.actions.some(action => action.id === "work-window"));
    assert.equal(plan.actions.find(action => action.id === "work-window").timing, "Next few days");
});

test("Garden intelligence provides a neutral routine-care action when no threshold is triggered", () => {
    const plan = buildGardenWeatherPlan({
        current: { precipitation: 0, humidity: 55, wind: 8, temperature: 24 },
        daily: [{ date: "2026-11-30", rainChance: 10, wind: 8, uv: 3, high: 25, low: 18, code: 1 }]
    });
    assert.equal(plan.actions.length, 1);
    assert.equal(plan.actions[0].id, "routine");
});

test("Garden intelligence handles missing weather values without throwing", () => {
    const plan = buildGardenWeatherPlan({});
    assert.ok(Array.isArray(plan.actions));
    assert.ok(plan.actions.length >= 1);
});

test("Weather page renders the structured garden action plan and general-care disclaimer", () => {
    const source = readFileSync(
        new URL("../js/pages/weather/weather-page.mjs", import.meta.url),
        "utf8"
    );
    assert.match(source, /buildGardenWeatherPlan/);
    assert.match(source, /weather-advice__actions/);
    assert.match(source, /not crop-specific instructions/);
});

test("Heavy-rain drainage action requires forecast rainfall amount or a heavy-rain weather code", () => {
    const probabilityOnly = buildGardenWeatherPlan({
        current: { precipitation: 0, humidity: 60, wind: 8, temperature: 24 },
        daily: [{ date: "2026-11-30", rainChance: 100, precipitation: 2, wind: 8, uv: 3, high: 25, low: 18, code: 61 }]
    });
    assert.equal(probabilityOnly.actions.some(action => action.id === "drainage"), false);

    const substantialRain = buildGardenWeatherPlan({
        current: { precipitation: 0, humidity: 60, wind: 8, temperature: 24 },
        daily: [{ date: "2026-11-30", rainChance: 40, precipitation: 22, wind: 8, uv: 3, high: 25, low: 18, code: 61 }]
    });
    assert.equal(substantialRain.actions.some(action => action.id === "drainage"), true);
});

test("Garden action summary distinguishes high-priority actions from additional precautions", () => {
    const plan = buildGardenWeatherPlan({
        current: { precipitation: 0, humidity: 90, wind: 8, temperature: 24 },
        daily: [{ date: "2026-11-30", rainChance: 10, precipitation: 0, wind: 8, uv: 8, high: 25, low: 18, code: 1 }]
    });
    assert.equal(plan.highPriorityCount, 0);
    assert.equal(plan.additionalCount, 2);
    assert.match(plan.summary, /2 additional garden actions/i);
});

test("Forecast normalization retains daily precipitation totals for heavy-rain decisions", () => {
    const normalized = normalizeForecast({
        timezone: "Asia/Manila",
        current: { time: "2026-11-30T08:00", temperature_2m: 25, relative_humidity_2m: 80, apparent_temperature: 27, precipitation: 0, rain: 0, showers: 0, weather_code: 3, wind_speed_10m: 10, wind_direction_10m: 90 },
        hourly: { time: ["2026-11-30T08:00"], temperature_2m: [25], precipitation_probability: [60], weather_code: [3] },
        daily: { time: ["2026-11-30"], weather_code: [61], temperature_2m_max: [28], temperature_2m_min: [22], precipitation_probability_max: [90], precipitation_sum: [24], uv_index_max: [5], wind_speed_10m_max: [15], sunrise: [""], sunset: [""] }
    }, { name: "Daet", latitude: 14.1, longitude: 122.95 });
    assert.equal(normalized.daily[0].precipitation, 24);
});

test("Garden action cards expose explicit priority labels in the page renderer", () => {
    const source = readFileSync(
        new URL("../js/pages/weather/weather-page.mjs", import.meta.url),
        "utf8"
    );
    assert.match(source, /HIGH PRIORITY/);
    assert.match(source, /ADDITIONAL PRECAUTION/);
    assert.match(source, /PLANNING/);
    assert.match(source, /weather-advice__priority/);
});

test("Garden action cards use responsive botanical styling", () => {
    const source = readFileSync(
        new URL("../css/pages/weather.css", import.meta.url),
        "utf8"
    );
    assert.match(source, /\.weather-advice__actions\s*\{[\s\S]*grid-template-columns:\s*repeat\(2/);
    assert.match(source, /@media \(max-width: 600px\)[\s\S]*\.weather-advice__actions\s*\{[\s\S]*grid-template-columns:\s*1fr/);
    assert.match(source, /\.weather-advice__priority--high/);
});


test("Weather location search uses manual city search without a device-location control", () => {
    const source = readFileSync(new URL("../js/pages/weather/weather-page.mjs", import.meta.url), "utf8");
    assert.match(source, /Search a city or town/);
    assert.doesNotMatch(source, /Use my location/);
    assert.doesNotMatch(source, /navigator\.geolocation/);
});

test("Homepage weather preview uses the shared botanical sage surface color", () => {
    const css = readFileSync(new URL("../css/pages/weather.css", import.meta.url), "utf8");
    assert.match(css, /\.home-weather\s*\{[^}]*background:\s*var\(--color-surface-sage\)/s);
});
