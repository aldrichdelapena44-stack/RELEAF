/** Opt-in shared account controls. This panel never sends local credentials. */
import { element } from "../utils/dom.mjs";
import { sharedAccounts, initializeSharedAccounts } from "../services/shared-account-runtime.mjs";
import { plants } from "../../data/plants.js";

const plantNames = new Map(plants.map(plant => [plant.id, plant.name]));

function button(text, handler, variant = "secondary") {
    const node = element("button", {
        className: `btn btn-${variant}`,
        text,
        attrs: { type: "button" }
    });
    node.addEventListener("click", handler);
    return node;
}
function paragraph(text, className = "") { return element("p", { text, className }); }
function field(label, id, type, autocomplete) {
    const wrap = element("div", { className: "field shared-account-field" });
    const input = element("input", { attrs: { id, name: id, type, required: "", autocomplete } });
    wrap.append(element("label", { text: label, attrs: { for: id } }), input);
    return { wrap, input };
}
function describeConflict(value, entity) {
    if (value?.deleted) return "Removed";
    const record = value && Object.hasOwn(value, "value") ? value.value : value;
    if (!record) return "No saved record";
    if (entity === "profile") return String(record.name ?? "No name");
    return `Planted ${record.plantingDate}; harvest check ${record.harvestDate}; ${record.readHarvestDate ? "read" : "unread"}.`;
}

export function createConnectedAccountPanel(profile) {
    initializeSharedAccounts();
    const panel = element("section", {
        className: "profile-panel shared-account-panel",
        attrs: { "aria-labelledby": "shared-account-heading", "data-garden-live": "" }
    });
    let disposed = false;
    const eligible = profile.registered && !profile.guest && Boolean(profile.accountId);
    panel.append(
        element("h2", { text: "Shared account & garden sync", attrs: { id: "shared-account-heading" } }),
        paragraph("Connect a shared account to keep this profile name and garden reminders together across your signed-in devices.")
    );
    if (!eligible) {
        panel.append(paragraph("Choose or create a local profile first. Guest gardens stay on this device."),
            element("a", { className: "btn btn-secondary", text: "Choose a local profile", attrs: { href: "#/profile/setup?mode=login" } }));
        panel.gardenDestroy = () => { disposed = true; };
        return panel;
    }

    const status = paragraph("Checking shared account availability…", "shared-account-status");
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    const error = paragraph("", "profile-feedback profile-feedback--error");
    error.setAttribute("role", "alert");
    const feedback = paragraph("", "profile-feedback");
    feedback.setAttribute("role", "status");
    const unavailable = paragraph("Shared accounts require the RELEAF backend launcher. Your local account and offline garden remain available.", "profile-notice");
    unavailable.hidden = true;
    const identity = paragraph("", "shared-account-identity");
    const forms = element("div", { className: "shared-account-entry" });
    const modes = element("div", { className: "shared-account-actions", attrs: { role: "group", "aria-label": "Shared account action" } });
    let mode = "login";
    const loginMode = button("Sign in", () => setMode("login"));
    const registerMode = button("Create shared account", () => setMode("register"));
    modes.append(loginMode, registerMode);

    const form = element("form", { className: "shared-account-form", attrs: { novalidate: "" } });
    const email = field("Shared email address", "shared-email", "email", "email");
    email.input.maxLength = 320;
    email.input.setAttribute("autocapitalize", "none");
    email.input.setAttribute("spellcheck", "false");
    const emailHint = paragraph("Use an email address you can verify and access on your devices.", "shared-account-hint");
    emailHint.id = "shared-email-hint";
    email.input.setAttribute("aria-describedby", emailHint.id);
    email.wrap.append(emailHint);

    const username = field("Shared username", "shared-username", "text", "username");
    username.input.maxLength = 32;
    username.input.setAttribute("autocapitalize", "none");
    username.input.setAttribute("spellcheck", "false");
    const usernameHint = paragraph("3–32 letters, numbers, underscores or hyphens; begin with a letter or number.", "shared-account-hint");
    usernameHint.id = "shared-username-hint";
    username.input.setAttribute("aria-describedby", usernameHint.id);
    username.wrap.append(usernameHint);
    const password = field("Shared password", "shared-password", "password", "current-password");
    password.input.maxLength = 512;
    const passwordHint = paragraph("Use 15–128 characters. Shared sign-in is separate from your local profile password.", "shared-account-hint");
    passwordHint.id = "shared-password-hint";
    password.input.setAttribute("aria-describedby", passwordHint.id);
    password.wrap.append(passwordHint);
    const confirmation = field("Confirm shared password", "shared-password-confirm", "password", "new-password");
    confirmation.input.maxLength = 512;
    const submit = element("button", { className: "btn btn-primary", text: "Sign in to shared account", attrs: { type: "submit" } });
    const reveal = button("Show password", () => {
        const show = password.input.type === "password";
        password.input.type = confirmation.input.type = show ? "text" : "password";
        reveal.textContent = show ? "Hide password" : "Show password";
    });
    const formActions = element("div", { className: "shared-account-actions" });
    formActions.append(submit, reveal);
    form.append(email.wrap, username.wrap, password.wrap, confirmation.wrap, formActions);
    forms.append(
        modes,
        form,
        paragraph("A verified email is required for shared sign-in. Signing in alone does not upload your local garden; link it below when you are ready.", "shared-account-hint")
    );

    const linking = element("div", { className: "shared-account-linking" });
    const consentLabel = element("label", { className: "shared-account-consent" });
    const consent = element("input", { attrs: { type: "checkbox", id: "shared-link-consent" } });
    consentLabel.append(consent, element("span", { text: "Link this local profile’s name and garden reminders to the signed-in shared account. Photos, videos, local passwords and roles remain on this device." }));
    const link = button("Link this local garden", () => perform(() => sharedAccounts.link()), "primary");
    linking.append(consentLabel, link);

    const actions = element("div", { className: "shared-account-actions" });
    const sync = button("Sync now", () => perform(() => sharedAccounts.sync()), "primary");
    const pause = button("Pause sync", () => perform(() => sharedAccounts.disconnect()));
    const signOut = button("Sign out shared account", () => perform(() => sharedAccounts.signOut()));
    const refresh = button("Check connection", () => perform(() => sharedAccounts.refresh()));
    actions.append(sync, pause, signOut, refresh);
    const conflicts = element("div", { className: "shared-account-conflicts" });
    const scope = paragraph("Shared sign-in needs a connection. Once linked, supported local edits can wait on this device and synchronize when the backend is reachable. Local profile reset does not delete a shared account.", "shared-account-hint");
    panel.append(identity, status, unavailable, forms, linking, actions, feedback, error, conflicts, scope);

    function setMode(next) {
        mode = next;
        loginMode.setAttribute("aria-pressed", String(mode === "login"));
        registerMode.setAttribute("aria-pressed", String(mode === "register"));
        confirmation.wrap.hidden = mode !== "register";
        confirmation.input.required = mode === "register";
        password.input.autocomplete = mode === "register" ? "new-password" : "current-password";
        submit.textContent = mode === "register" ? "Create shared account" : "Sign in to shared account";
        error.textContent = "";
    }
    async function perform(action) {
        if (disposed) return;
        error.textContent = "";
        if (sharedAccounts.state().ownerId !== profile.accountId) {
            error.textContent = "The active local profile changed. Reopen Profile before managing its shared account.";
            return;
        }
        try { await action(); }
        catch (cause) {
            if (!disposed) error.textContent = cause instanceof Error ? cause.message : "Unable to complete shared account action.";
        }
        if (!disposed) render();
    }
    form.addEventListener("submit", event => {
        event.preventDefault();
        const user = username.input.value.trim().toLowerCase();
        const emailAddress = email.input.value.trim().toLowerCase();
        const secret = password.input.value;
        error.textContent = "";

        if (!emailAddress || emailAddress.length > 320 || !email.input.checkValidity()) {
            error.textContent = "Enter a valid shared-account email address.";
            email.input.focus();
            return;
        }
        if (!/^[a-z0-9][a-z0-9_-]{2,31}$/.test(user)) {
            error.textContent = "Enter a shared username with 3–32 letters, numbers, underscores or hyphens.";
            username.input.focus();
            return;
        }
        const characters = [...secret].length;
        if (characters < 15 || characters > 128 || new TextEncoder().encode(secret).length > 512) {
            error.textContent = "Use a shared password with 15–128 characters.";
            password.input.focus();
            return;
        }
        if (mode === "register" && secret !== confirmation.input.value) {
            error.textContent = "Shared passwords do not match.";
            confirmation.input.focus();
            return;
        }
        perform(async () => {
            await sharedAccounts.authenticate(mode, user, emailAddress, secret);
            password.input.value = confirmation.input.value = "";
        });
    });
    consent.addEventListener("change", render);

    function render() {
        if (disposed) return;
        const state = sharedAccounts.state();
        const sameOwner = state.eligible && state.ownerId === profile.accountId;
        const sharedUser = state.session?.user;
        const saved = state.sync;
        const enabled = Boolean(saved.linked && saved.enabled);
        const list = Array.isArray(saved.conflicts) ? saved.conflicts : [];
        panel.setAttribute("aria-busy", String(state.busy));
        unavailable.hidden = state.available !== false;
        forms.hidden = Boolean(sharedUser);
        identity.textContent = sharedUser ? `Signed in as ${sharedUser.username}` : "No shared account signed in.";
        linking.hidden = !sharedUser || enabled;
        link.textContent = saved.linked ? "Resume this linked garden" : "Link this local garden";
        link.disabled = state.busy || !consent.checked || !sameOwner;
        sync.hidden = !saved.linked;
        sync.disabled = state.busy || !enabled || !sameOwner;
        pause.hidden = !enabled;
        pause.disabled = state.busy;
        signOut.hidden = !sharedUser;
        signOut.disabled = state.busy;
        refresh.disabled = state.busy;
        consent.disabled = state.busy;
        for (const input of form.querySelectorAll("input,button")) input.disabled = state.busy;
        loginMode.disabled = registerMode.disabled = state.busy;
        if (!sameOwner) {
            status.textContent = "The active local profile changed. Reopen Profile to manage its shared account.";
            forms.hidden = linking.hidden = true;
        } else if (state.busy) {
            status.textContent = "Working on your shared account…";
        } else if (enabled) {
            const count = Number(saved.pending) || 0;
            status.textContent = list.length ? `${list.length} difference${list.length === 1 ? " needs" : "s need"} your choice.` :
                count ? `${count} change${count === 1 ? " is" : "s are"} waiting to sync.` :
                saved.lastSync ? "Your linked garden has synchronized." : "This garden is linked and ready to sync.";
        } else if (saved.linked) {
            status.textContent = "Synchronization is paused. Your local garden is available on this device.";
        } else {
            status.textContent = "This garden is local. Sign in and link it to start synchronization.";
        }
        feedback.textContent = state.notice || "";
        error.textContent = String(state.error || saved.error || "");
        conflicts.replaceChildren();
        if (list.length) {
            conflicts.append(element("h3", { text: "Choose which version to keep" }),
                paragraph("Changes stay separate until you choose. Review each difference before continuing."));
        }
        for (const conflict of list) {
            const card = element("article", { className: "shared-account-conflict" });
            const title = conflict.entity === "profile" ? "Profile name" : `${plantNames.get(conflict.id) ?? conflict.id} reminder`;
            card.append(element("h4", { text: title }),
                paragraph(`This device: ${describeConflict(conflict.local, conflict.entity)}`),
                paragraph(`Shared version: ${describeConflict(conflict.remote, conflict.entity)}`));
            const choices = element("div", { className: "shared-account-actions" });
            const keep = button("Keep this device", () => perform(() => sharedAccounts.resolve(conflict.key, "local")));
            const use = button("Use shared version", () => perform(() => sharedAccounts.resolve(conflict.key, "remote")));
            keep.disabled = use.disabled = state.busy || !enabled;
            choices.append(keep, use);
            card.append(choices);
            conflicts.append(card);
        }
    }
    setMode("login");
    const unsubscribe = sharedAccounts.subscribe(render);
    panel.gardenDestroy = () => { disposed = true; unsubscribe(); };
    render();
    perform(() => sharedAccounts.refresh());
    return panel;
}
