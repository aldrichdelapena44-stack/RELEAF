import { element, routeLink } from "../../utils/dom.mjs";

import {
    buildGardenWeatherPlan,
    describeWeatherCode,
    formatWeatherDate,
    formatWeatherLocationLabel,
    formatWeatherTime,
    getCountryNameForSearchQuery,
    loadWeather,
    readSavedWeatherLocation,
    saveWeatherLocation,
    searchWeatherLocations,
    weatherSymbol
} from "../../services/weather-service.mjs";

/**
 * Official DOST-PAGASA destinations. RELEAF links to these pages rather than
 * scraping or republishing warning bulletins, so the issuing agency remains
 * the authoritative source for safety-critical information.
 */
export const PAGASA_OFFICIAL_SOURCES = Object.freeze([
    Object.freeze({
        id: "weather-advisories",
        title: "Weather Advisories",
        description: "Check whether PAGASA has issued a current weather advisory.",
        href: "https://www.pagasa.dost.gov.ph/weather/weather-advisory"
    }),
    Object.freeze({
        id: "tropical-cyclone-bulletins",
        title: "Tropical Cyclone Bulletins",
        description: "Official bulletins for monitored tropical cyclones and related hazards.",
        href: "https://www.pagasa.dost.gov.ph/tropical-cyclone/severe-weather-bulletin"
    }),
    Object.freeze({
        id: "rainfall-thunderstorm-warnings",
        title: "Rainfall and Thunderstorm Warnings",
        description: "PAGASA rainfall warning levels and thunderstorm advisories.",
        href: "https://www.pagasa.dost.gov.ph/information/rainfall-and-thunderstorm-warning-system"
    }),
    Object.freeze({
        id: "farm-weather-forecast",
        title: "Farm Weather Forecast",
        description: "Agricultural weather conditions, soil moisture and farming advisories.",
        href: "https://www.pagasa.dost.gov.ph/agri-weather"
    })
]);


function metric(label, value, detail = "") {
    const card = element("article", { className: "weather-metric" });
    card.append(
        element("span", { className: "weather-metric__label", text: label }),
        element("strong", { className: "weather-metric__value", text: value }),
        ...(detail ? [element("small", { text: detail })] : [])
    );
    return card;
}

function renderForecast(weather, mount) {
    const current = weather.current;
    const daily = weather.daily || [];
    const hourly = weather.hourly || [];
    const section = element("section", { className: "weather-dashboard", attrs: { "aria-label": "Weather forecast" } });

    const currentPanel = element("section", { className: "weather-current" });
    const top = element("div", { className: "weather-current__top" });
    const place = element("div");
    place.append(
        element("p", { className: "weather-eyebrow", text: "RELEAF WEATHER MONITORING" }),
        element("h2", { text: formatWeatherLocationLabel(weather.location) }),
        element("p", { className: "weather-muted", text: weather.location.timezone || "Local time zone" })
    );
    const status = element("span", {
        className: `weather-status${weather.stale ? " is-stale" : ""}`,
        text: weather.stale ? "Offline · saved forecast" : weather.cached ? "Recently updated" : "Forecast available"
    });
    top.append(place, status);

    const hero = element("div", { className: "weather-current__hero" });
    hero.append(
        element("span", { className: "weather-current__icon", text: weatherSymbol(current.code), attrs: { "aria-hidden": "true" } }),
        element("div", { className: "weather-current__reading" })
    );
    hero.lastElementChild.append(
        element("strong", { className: "weather-current__temperature", text: `${Math.round(current.temperature)}°C` }),
        element("h3", { text: describeWeatherCode(current.code) }),
        element("p", { className: "weather-muted", text: `Feels like ${Math.round(current.feelsLike)}°C` })
    );

    const metrics = element("div", { className: "weather-metrics" });
    metrics.append(
        metric("Humidity", `${Math.round(current.humidity)}%`),
        metric("Rain probability", `${Math.round(daily[0]?.rainChance ?? 0)}%`, "Today"),
        metric("Wind speed", `${Math.round(current.wind)} km/h`),
        metric("UV index", Number.isFinite(daily[0]?.uv) ? `${Math.round(daily[0].uv)} · ${daily[0].uv >= 8 ? "Very high" : daily[0].uv >= 6 ? "High" : daily[0].uv >= 3 ? "Moderate" : "Low"}` : "Unavailable")
    );
    currentPanel.append(top, hero, metrics);

    const hourlyPanel = element("section", { className: "weather-section" });
    hourlyPanel.append(
        element("div", { className: "weather-section__heading" })
    );
    hourlyPanel.lastElementChild.append(
        element("h3", { text: "The next 24 hours" }),
        element("p", { className: "weather-muted", text: "Hourly temperature and rain chance" })
    );
    const hourlyList = element("div", {
        className: "weather-hourly",
        attrs: { role: "region", "aria-label": "Next 24 hours of weather", tabindex: "0" }
    });
    hourly.slice(0, 24).forEach(row => {
        const item = element("article", { className: "weather-hour" });
        item.append(
            element("span", { className: "weather-muted", text: formatWeatherTime(row.time), attrs: { "aria-label": `Forecast time ${formatWeatherTime(row.time)}` } }),
            element("span", { className: "weather-hour__icon", text: weatherSymbol(row.code), attrs: { "aria-hidden": "true" } }),
            element("strong", { text: `${Math.round(row.temperature)}°` }),
            element("small", { text: `${Math.round(row.rainChance ?? 0)}% rain` })
        );
        hourlyList.append(item);
    });
    hourlyPanel.append(
        hourlyList,
        element("p", { className: "weather-hourly-hint weather-muted", text: "Scroll horizontally to view all 24 hours." })
    );

    const dailyPanel = element("section", { className: "weather-section" });
    dailyPanel.append(
        element("div", { className: "weather-section__heading" })
    );
    dailyPanel.lastElementChild.append(
        element("h3", { text: "The next seven days" }),
        element("p", { className: "weather-muted", text: "Temperatures in Celsius · rain chance and wind for garden planning" })
    );
    const dailyGrid = element("div", { className: "weather-daily" });
    daily.forEach(row => {
        const item = element("article", { className: "weather-day" });
        item.append(
            element("strong", { text: formatWeatherDate(row.date) }),
            element("span", { className: "weather-day__icon", text: weatherSymbol(row.code), attrs: { "aria-hidden": "true" } }),
            element("span", { className: "weather-day__temps", text: `${Math.round(row.high)}° / ${Math.round(row.low)}°` }),
            element("span", { className: "weather-muted", text: describeWeatherCode(row.code) }),
            element("small", { text: `${Math.round(row.rainChance ?? 0)}% rain` }),
            element("small", { className: "weather-day__detail", text: Number.isFinite(row.wind) ? `Wind ${Math.round(row.wind)} km/h` : "Wind unavailable" }),
            element("small", { className: "weather-day__detail", text: Number.isFinite(row.uv) ? `UV ${Math.round(row.uv)} · ${row.uv >= 8 ? "Very high" : row.uv >= 6 ? "High" : row.uv >= 3 ? "Moderate" : "Low"}` : "UV unavailable" })
        );
        dailyGrid.append(item);
    });
    dailyPanel.append(dailyGrid);

    const advicePanel = element("section", { className: "weather-advice" });
    advicePanel.append(
        element("p", { className: "weather-eyebrow", text: "WEATHER FOR YOUR GARDEN" }),
        element("h3", { text: "Plan with the weather." })
    );
    const gardenPlan = buildGardenWeatherPlan(weather);
    advicePanel.append(
        element("p", { className: "weather-advice__summary", text: gardenPlan.summary })
    );
    const adviceList = element("div", {
        className: "weather-advice__actions",
        attrs: { "aria-label": "Weather-based garden actions" }
    });
    gardenPlan.actions.forEach(action => {
        const item = element("article", {
            className: `weather-advice__action weather-advice__action--${action.priority}`
        });
        const priorityLabel = action.priority === "high"
            ? "HIGH PRIORITY"
            : action.priority === "medium"
                ? "ADDITIONAL PRECAUTION"
                : "PLANNING";
        const meta = element("div", { className: "weather-advice__meta" });
        meta.append(
            element("span", { className: `weather-advice__priority weather-advice__priority--${action.priority}`, text: priorityLabel }),
            element("span", { className: "weather-advice__timing", text: action.timing })
        );
        item.append(
            meta,
            element("h4", { text: action.title }),
            element("p", { text: action.detail })
        );
        adviceList.append(item);
    });
    advicePanel.append(adviceList);
    advicePanel.append(
        element("p", {
            className: "weather-advice__disclaimer",
            text: "These are general weather-based suggestions, not crop-specific instructions. Check each plant's needs and local conditions before acting."
        })
    );

    const pagasaPanel = element("section", {
        className: "weather-advisory-links",
        attrs: { "aria-labelledby": "weather-pagasa-heading" }
    });
    pagasaPanel.append(
        element("p", { className: "weather-eyebrow", text: "OFFICIAL DOST-PAGASA SOURCES" }),
        element("h3", {
            text: "Check official forecasts and warnings.",
            attrs: { id: "weather-pagasa-heading" }
        }),
        element("p", {
            className: "weather-muted weather-advisory-links__intro",
            text: "RELEAF's garden forecast uses Open-Meteo data. For official Philippine weather forecasts, tropical cyclone bulletins, rainfall warnings and farm advisories, consult DOST-PAGASA directly. RELEAF is not an official warning feed and does not issue or reinterpret government alerts."
        }),
        element("p", {
            className: "weather-advisory-links__note",
            text: "For urgent or safety-critical decisions, follow the latest DOST-PAGASA bulletins and your local disaster risk reduction and management office."
        })
    );

    const pagasaSources = element("div", {
        className: "weather-advisory-links__sources",
        attrs: { role: "group", "aria-label": "Official PAGASA resources" }
    });
    PAGASA_OFFICIAL_SOURCES.forEach(source => {
        const link = element("a", {
            className: "weather-advisory-source",
            attrs: {
                href: source.href,
                target: "_blank",
                rel: "noopener noreferrer",
                referrerpolicy: "no-referrer",
                "aria-label": `${source.title}. ${source.description} Opens in a new tab.`,
                "data-pagasa-source": source.id
            }
        });
        link.append(
            element("strong", { className: "weather-advisory-source__title", text: source.title }),
            element("span", { className: "weather-advisory-source__description", text: source.description }),
            element("span", { className: "weather-advisory-source__action", text: "Open official PAGASA page ↗", attrs: { "aria-hidden": "true" } })
        );
        pagasaSources.append(link);
    });
    pagasaPanel.append(pagasaSources);

    const retrievedAt = Number(weather.savedAt) || Date.now();
    const retrievedDate = new Date(retrievedAt);
    let retrievedLabel = retrievedDate.toLocaleString();
    try {
        if (weather.location.timezone) {
            retrievedLabel = new Intl.DateTimeFormat("en-PH", {
                dateStyle: "medium",
                timeStyle: "short",
                timeZone: weather.location.timezone
            }).format(retrievedDate);
        }
    } catch {
        // Fall back to the browser's local time zone if provider metadata is invalid.
    }
    const footer = element("p", { className: "weather-attribution" });
    const sourceLink = element("a", {
        text: "Open-Meteo",
        attrs: { href: "https://open-meteo.com/", target: "_blank", rel: "noopener noreferrer" }
    });
    const retrievedTime = element("time", {
        text: retrievedLabel,
        attrs: { datetime: retrievedDate.toISOString() }
    });
    footer.append(
        "Weather data: ", sourceLink,
        " · Last retrieved: ", retrievedTime,
        weather.location.timezone ? ` · Forecast time zone: ${weather.location.timezone}` : "",
        " · Data licensed under CC BY 4.0.",
        weather.stale ? " Showing saved data; refresh when online." : ""
    );
    section.append(currentPanel, hourlyPanel, dailyPanel, advicePanel, pagasaPanel, footer);
    mount.replaceChildren(section);
}

export function createWeatherPage() {
    const page = element("div", { className: "weather-page" });
    const intro = element("section", { className: "weather-intro" });
    intro.append(
        element("p", { className: "weather-eyebrow", text: "WEATHER FOR YOUR GARDEN" }),
        element("h1", { text: "Plan with the weather." }),
        element("p", { className: "weather-intro__description", text: "A local forecast, simple garden-planning guidance and clear conditions for your chosen location." })
    );

    const locationPanel = element("section", { className: "weather-location" });
    const form = element("form", { className: "weather-location__form" });
    const label = element("label", { text: "Search a city or town", attrs: { for: "weather-location-query" } });
    const input = element("input", {
        attrs: {
            id: "weather-location-query",
            name: "location",
            type: "search",
            placeholder: "Enter a city or municipality",
            minlength: "2",
            autocomplete: "off",
            required: "required"
        }
    });
    const searchButton = element("button", { className: "btn btn-primary", text: "Find location", attrs: { type: "submit" } });
    form.append(label, input, searchButton);
    const hint = element("p", { className: "weather-muted", text: "Search for a city or town. Your chosen location is saved in this browser." });
    const message = element("p", { className: "weather-message", attrs: { role: "status", "aria-live": "polite" } });
    const results = element("div", { className: "weather-location__results", attrs: { role: "list", "aria-label": "Matching locations" } });
    const dashboardMount = element("div", { className: "weather-dashboard-mount" });
    locationPanel.append(form, hint, message, results);
    page.append(intro, locationPanel, dashboardMount);

    let activeController = null;
    let destroyed = false;

    async function showWeather(location, { forceRefresh = false } = {}) {
        activeController?.abort();
        activeController = new AbortController();
        message.textContent = "Loading weather forecast…";
        dashboardMount.setAttribute("aria-busy", "true");
        try {
            const weather = await loadWeather(location, {
                forceRefresh,
                signal: activeController.signal
            });
            if (destroyed) return;
            renderForecast(weather, dashboardMount);
            message.textContent = weather.stale
                ? "Showing the last saved forecast. Connect to the internet to refresh it."
                : `Forecast updated for ${weather.location.name}.`;
        } catch (error) {
            if (error.name !== "AbortError" && !destroyed) {
                message.textContent = `${error.message} Check your connection and try again.`;
            }
        } finally {
            dashboardMount.removeAttribute("aria-busy");
        }
    }

    form.addEventListener("submit", async event => {
        event.preventDefault();
        const query = input.value.trim();
        if (query.length < 2) {
            message.textContent = "Enter at least two characters to search.";
            return;
        }
        searchButton.disabled = true;
        results.replaceChildren();
        message.textContent = "Searching locations…";
        try {
            const locations = await searchWeatherLocations(query);
            if (!locations.length) {
                const countryName = getCountryNameForSearchQuery(query);
                message.textContent = countryName
                    ? `${countryName} is a country. Search for a city or town within ${countryName} instead.`
                    : "No matching locations found. Try another city or municipality.";
                return;
            }
            message.textContent = "Choose the correct location:";
            locations.forEach(location => {
                const button = element("button", {
                    className: "weather-location__result",
                    text: formatWeatherLocationLabel(location),
                    attrs: { type: "button" }
                });
                button.addEventListener("click", () => {
                    const selected = saveWeatherLocation(location);
                    results.replaceChildren();
                    showWeather(selected, { forceRefresh: true });
                });
                results.append(button);
            });
        } catch (error) {
            message.textContent = `${error.message} Location search requires an internet connection.`;
        } finally {
            searchButton.disabled = false;
        }
    });

    const saved = readSavedWeatherLocation();
    if (saved) {
        input.value = saved.name;
        showWeather(saved);
    } else {
        message.textContent = "Search for a city or town to see its local weather forecast.";
    }

    return {
        element: page,
        destroy() {
            destroyed = true;
            activeController?.abort();
        }
    };
}
