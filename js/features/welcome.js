/**
 * RELEAF — Welcome Screen
 * Minimal entry layout, botanical corner foliage, aviary motion controls,
 * and the three-day bird mood cycle.
 */

const LAST_VISIT_KEY = "releaf_last_visit";
const THREE_DAYS_MS = 72 * 60 * 60 * 1000;
const SVG_NS = "http://www.w3.org/2000/svg";

const WELCOME_FOLIAGE = `
  <svg class="welcome-foliage welcome-foliage--left"
       viewBox="0 0 440 360"
       aria-hidden="true"
       focusable="false">
    <g class="welcome-foliage__stems" fill="none" stroke-linecap="round">
      <path d="M18 360 C42 285 85 214 154 112" stroke="#354636" stroke-width="7"/>
      <path d="M72 360 C95 292 144 235 215 177" stroke="#4A5F4B" stroke-width="6"/>
      <path d="M0 360 C8 290 18 235 48 164" stroke="#273628" stroke-width="6"/>
      <path d="M166 360 C184 298 231 228 296 164" stroke="#354636" stroke-width="6"/>
    </g>

    <g class="welcome-foliage__layer welcome-foliage__layer--back">
      <path d="M48 292 C5 279 -11 236 5 198 C47 207 73 248 48 292Z" fill="#DBE4A6"/>
      <path d="M63 260 C61 216 89 181 128 174 C140 215 111 252 63 260Z" fill="#4A5F4B"/>
      <path d="M112 215 C91 174 105 133 139 111 C169 145 156 190 112 215Z" fill="#354636"/>
      <path d="M20 343 C-8 314 -5 278 19 252 C52 277 52 317 20 343Z" fill="#4A5F4B"/>
    </g>

    <g class="welcome-foliage__layer welcome-foliage__layer--middle">
      <path d="M92 350 C26 326 5 272 29 222 C73 231 105 268 112 306 C120 251 163 207 211 204 C225 267 183 322 112 337Z" fill="#354636"/>
      <path d="M112 337 C98 292 78 258 43 235" fill="none" stroke="#DBE4A6" stroke-width="4" stroke-linecap="round"/>
      <path d="M112 337 C133 287 163 247 198 218" fill="none" stroke="#DBE4A6" stroke-width="4" stroke-linecap="round"/>
      <path d="M157 290 C145 246 166 211 202 195 C224 235 205 274 157 290Z" fill="#DBE4A6"/>
      <path d="M185 248 C190 205 224 180 265 184 C268 229 235 257 185 248Z" fill="#4A5F4B"/>
    </g>

    <g class="welcome-foliage__layer welcome-foliage__layer--front">
      <path d="M34 360 C18 320 25 284 55 256 C88 294 80 335 34 360Z" fill="#273628"/>
      <path d="M72 360 C67 314 88 280 126 265 C145 309 122 345 72 360Z" fill="#4A5F4B"/>
      <path d="M216 360 C192 323 202 283 236 260 C268 298 257 339 216 360Z" fill="#DBE4A6"/>
      <path d="M256 360 C248 320 270 288 307 278 C325 319 300 350 256 360Z" fill="#354636"/>
    </g>
  </svg>

  <svg class="welcome-foliage welcome-foliage--right"
       viewBox="0 0 440 360"
       aria-hidden="true"
       focusable="false">
    <g class="welcome-foliage__stems" fill="none" stroke-linecap="round">
      <path d="M18 360 C42 285 85 214 154 112" stroke="#354636" stroke-width="7"/>
      <path d="M72 360 C95 292 144 235 215 177" stroke="#4A5F4B" stroke-width="6"/>
      <path d="M0 360 C8 290 18 235 48 164" stroke="#273628" stroke-width="6"/>
      <path d="M166 360 C184 298 231 228 296 164" stroke="#354636" stroke-width="6"/>
    </g>

    <g class="welcome-foliage__layer welcome-foliage__layer--back">
      <path d="M48 292 C5 279 -11 236 5 198 C47 207 73 248 48 292Z" fill="#DBE4A6"/>
      <path d="M63 260 C61 216 89 181 128 174 C140 215 111 252 63 260Z" fill="#4A5F4B"/>
      <path d="M112 215 C91 174 105 133 139 111 C169 145 156 190 112 215Z" fill="#354636"/>
      <path d="M20 343 C-8 314 -5 278 19 252 C52 277 52 317 20 343Z" fill="#4A5F4B"/>
    </g>

    <g class="welcome-foliage__layer welcome-foliage__layer--middle">
      <path d="M92 350 C26 326 5 272 29 222 C73 231 105 268 112 306 C120 251 163 207 211 204 C225 267 183 322 112 337Z" fill="#354636"/>
      <path d="M112 337 C98 292 78 258 43 235" fill="none" stroke="#DBE4A6" stroke-width="4" stroke-linecap="round"/>
      <path d="M112 337 C133 287 163 247 198 218" fill="none" stroke="#DBE4A6" stroke-width="4" stroke-linecap="round"/>
      <path d="M157 290 C145 246 166 211 202 195 C224 235 205 274 157 290Z" fill="#DBE4A6"/>
      <path d="M185 248 C190 205 224 180 265 184 C268 229 235 257 185 248Z" fill="#4A5F4B"/>
    </g>

    <g class="welcome-foliage__layer welcome-foliage__layer--front">
      <path d="M34 360 C18 320 25 284 55 256 C88 294 80 335 34 360Z" fill="#273628"/>
      <path d="M72 360 C67 314 88 280 126 265 C145 309 122 345 72 360Z" fill="#4A5F4B"/>
      <path d="M216 360 C192 323 202 283 236 260 C268 298 257 339 216 360Z" fill="#DBE4A6"/>
      <path d="M256 360 C248 320 270 288 307 278 C325 319 300 350 256 360Z" fill="#354636"/>
    </g>
  </svg>
`;

function mountWelcomeFoliage(welcome) {
    if (!welcome || welcome.querySelector(".welcome-foliage")) {
        return;
    }

    welcome.insertAdjacentHTML("afterbegin", WELCOME_FOLIAGE);
}

function readLastVisit() {
    try {
        const stored = window.localStorage.getItem(LAST_VISIT_KEY);
        const parsed = stored ? Date.parse(stored) : NaN;

        return Number.isFinite(parsed) ? parsed : null;
    } catch {
        return null;
    }
}

function writeLastVisit(timestamp = Date.now()) {
    try {
        window.localStorage.setItem(
            LAST_VISIT_KEY,
            new Date(timestamp).toISOString()
        );

        return true;
    } catch {
        return false;
    }
}

function moodForLastVisit(lastVisit, now = Date.now()) {
    if (!Number.isFinite(lastVisit)) {
        return "happy";
    }

    return now - lastVisit >= THREE_DAYS_MS
        ? "crying"
        : "happy";
}

function mountTears(aviary) {
    const stage = aviary?.querySelector(".aviary__hop");

    if (!stage || stage.querySelector(".aviary__tears")) {
        return;
    }

    const tears = document.createElementNS(SVG_NS, "svg");
    tears.setAttribute("class", "aviary__tears");
    tears.setAttribute("viewBox", "0 0 1254 1254");
    tears.setAttribute("preserveAspectRatio", "none");
    tears.setAttribute("aria-hidden", "true");
    tears.setAttribute("focusable", "false");

    tears.innerHTML = `
      <g transform="translate(438 585)">
        <g class="aviary__tear aviary__tear--left">
          <path class="aviary__tear-shape"
                d="M0 -20 C-8 -7 -16 3 -16 13 C-16 25 -9 33 0 33 C9 33 16 25 16 13 C16 3 8 -7 0 -20Z"/>
          <path class="aviary__tear-highlight"
                d="M-7 8 C-8 14 -5 18 -2 19 C-2 14 0 10 2 6 C-2 7 -5 7 -7 8Z"/>
        </g>
      </g>
      <g transform="translate(710 525)">
        <g class="aviary__tear aviary__tear--right">
          <path class="aviary__tear-shape"
                d="M0 -20 C-8 -7 -16 3 -16 13 C-16 25 -9 33 0 33 C9 33 16 25 16 13 C16 3 8 -7 0 -20Z"/>
          <path class="aviary__tear-highlight"
                d="M-7 8 C-8 14 -5 18 -2 19 C-2 14 0 10 2 6 C-2 7 -5 7 -7 8Z"/>
        </g>
      </g>
    `;

    stage.append(tears);
}

function setMood(aviary, bird, mood) {
    const normalized = mood === "crying" ? "crying" : "happy";

    aviary.dataset.mood = normalized;

    if (bird) {
        bird.alt = normalized === "crying"
            ? "RELEAF green bird mascot with falling tears"
            : "RELEAF happy green bird mascot";
    }

    aviary.setAttribute(
        "aria-label",
        normalized === "crying"
            ? "The RELEAF bird is sad because the garden has not been visited for three days."
            : "The happy RELEAF green bird is resting on its perch."
    );

    return normalized;
}

function installMoodPreviewHelper(aviary, bird) {
    const helper = {
        key: LAST_VISIT_KEY,
        thresholdHours: 72,

        preview(mood = "happy") {
            return setMood(aviary, bird, mood);
        },

        previewAfterHours(hours) {
            const elapsed = Number(hours);

            if (!Number.isFinite(elapsed) || elapsed < 0) {
                throw new TypeError("Hours must be a non-negative number.");
            }

            return setMood(
                aviary,
                bird,
                elapsed >= 72 ? "crying" : "happy"
            );
        },

        setLastVisitHoursAgo(hours) {
            const elapsed = Number(hours);

            if (!Number.isFinite(elapsed) || elapsed < 0) {
                throw new TypeError("Hours must be a non-negative number.");
            }

            const simulatedVisit = Date.now() - elapsed * 60 * 60 * 1000;
            writeLastVisit(simulatedVisit);

            return setMood(
                aviary,
                bird,
                moodForLastVisit(simulatedVisit)
            );
        },

        markVisitNow() {
            writeLastVisit(Date.now());
            return setMood(aviary, bird, "happy");
        },

        getLastVisit() {
            try {
                return window.localStorage.getItem(LAST_VISIT_KEY);
            } catch {
                return null;
            }
        }
    };

    try {
        Object.defineProperty(window, "releafWelcomeMood", {
            configurable: true,
            value: Object.freeze(helper)
        });
    } catch {
        window.releafWelcomeMood = Object.freeze(helper);
    }
}

export function initializeWelcome() {
    const welcome = document.getElementById("welcome-screen");
    const aviary = document.getElementById("welcome-aviary");
    const button = document.getElementById("aviary-motion-button");
    const bird = aviary?.querySelector(".aviary__bird");

    if (!welcome || !aviary || !button || !bird) {
        console.warn("RELEAF welcome screen or aviary controls are missing.");
        return;
    }

    mountWelcomeFoliage(welcome);
    mountTears(aviary);

    // Keep the title and description available to screen readers.
    const description = welcome.querySelector(".welcome-description");

    if (description?.id) {
        welcome.setAttribute("aria-describedby", description.id);
    }

    // Determine the mood from the previous visit before recording this visit.
    const now = Date.now();
    const previousVisit = readLastVisit();
    const initialMood = moodForLastVisit(previousVisit, now);

    setMood(aviary, bird, initialMood);
    writeLastVisit(now);

    installMoodPreviewHelper(aviary, bird);

    if (button.dataset.welcomeBound === "true") {
        return;
    }

    button.dataset.welcomeBound = "true";
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
        const paused = aviary.dataset.paused !== "true";

        aviary.dataset.paused = String(paused);
        button.setAttribute("aria-pressed", String(paused));
        button.textContent = paused
            ? "Resume bird motion"
            : "Pause bird motion";
    });
}
