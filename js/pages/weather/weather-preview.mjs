import { element, routeLink } from "../../utils/dom.mjs";
import {
    describeWeatherCode,
    loadWeather,
    readSavedWeatherLocation,
    weatherSymbol
} from "../../services/weather-service.mjs";

export function createWeatherPreview() {
    const section = element("section", {
        className: "home-weather",
        attrs: { "aria-labelledby": "home-weather-title" }
    });
    const intro = element("div", { className: "home-weather__intro" });
    intro.append(
        element("p", { className: "weather-eyebrow", text: "WEATHER FOR YOUR GARDEN" }),
        element("h2", { attrs: { id: "home-weather-title" }, text: "Plan with the weather." }),
        element("p", { text: "Check local conditions before planning your garden activities." })
    );
    const content = element("div", { className: "home-weather__content" });
    const status = element("p", { className: "weather-muted", attrs: { role: "status", "aria-live": "polite" } });
    const open = routeLink("WeatherActivity", "Open Weather", { className: "btn btn-primary" });
    const panel = element("div", { className: "home-weather__summary" });
    panel.append(status, open);
    content.append(panel);
    section.append(intro, content);

    let destroyed = false;
    const saved = readSavedWeatherLocation();

    if (!saved) {
        status.textContent = "Choose your city to see current weather and a local seven-day forecast.";
        open.textContent = "Set weather location";
        return {
            element: section,
            destroy() { destroyed = true; }
        };
    }

    status.textContent = `Loading weather for ${saved.name}…`;
    loadWeather(saved).then(weather => {
        if (destroyed) return;
        const current = weather.current;
        const reading = element("div", { className: "home-weather__reading" });
        reading.append(
            element("span", { className: "home-weather__icon", text: weatherSymbol(current.code), attrs: { "aria-hidden": "true" } }),
            element("div", { className: "home-weather__details" })
        );
        reading.lastElementChild.append(
            element("strong", { text: `${Math.round(current.temperature)}°C` }),
            element("span", { text: describeWeatherCode(current.code) }),
            element("small", { text: `${saved.name}${weather.stale ? " · Saved forecast" : ""}` })
        );
        const stats = element("div", { className: "home-weather__stats" });
        [
            ["Humidity", `${Math.round(current.humidity)}%`],
            ["Rain chance", `${Math.round(weather.daily[0]?.rainChance ?? 0)}%`],
            ["Wind", `${Math.round(current.wind)} km/h`],
            ["UV index", Number.isFinite(weather.daily[0]?.uv) ? String(Math.round(weather.daily[0].uv)) : "—"]
        ].forEach(([label, value]) => {
            const item = element("div", { className: "home-weather__stat" });
            item.append(element("span", { text: label }), element("strong", { text: value }));
            stats.append(item);
        });
        const attribution = element("small", {
            className: "weather-attribution",
            text: "Weather data by Open-Meteo · CC BY 4.0"
        });
        const source = element("a", {
            text: "Open-Meteo",
            attrs: { href: "https://open-meteo.com/", target: "_blank", rel: "noopener noreferrer" }
        });
        attribution.replaceChildren("Weather data by ", source, " · CC BY 4.0");
        panel.replaceChildren(reading, stats, status, open, attribution);
        status.textContent = `Last updated ${new Date(weather.savedAt || Date.now()).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}${weather.stale ? " · Offline saved data" : ""}`;
    }).catch(() => {
        if (!destroyed) status.textContent = "Weather is temporarily unavailable. Open Weather to retry or choose another location.";
    });

    return {
        element: section,
        destroy() { destroyed = true; }
    };
}
