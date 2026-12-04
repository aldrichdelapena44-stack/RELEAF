import { createGardenActivityPanel, createProfileReset } from "../../components/garden-panels.mjs";
import { createConnectedAccountPanel } from "../../components/connected-account-panel.mjs";
import { gardenAccounts, ACCOUNT_DATA_EVENT } from "../../services/garden-runtime.mjs";

/**
 * RELEAF - Local Profile Dashboard
 */

import {
    element,
    routeLink,
    createIcon
} from "../../utils/dom.mjs";

import {
    createEducationalLayout
} from "../../components/education-layout.mjs";

function createEntryLink(mode, label, primary = false) {
    return element("a", {
        className: primary
            ? "btn btn-primary"
            : "btn btn-secondary",

        text: label,

        attrs: {
            href: `#/profile/setup?mode=${mode}`
        }
    });
}

function createPanel(title) {
    const panel = element("section", {
        className: "profile-panel"
    });

    panel.append(
        element("h2", {
            text: title
        })
    );

    return panel;
}

function createNotice(text) {
    return element("p", {
        className: "profile-notice",
        text
    });
}

function createDetailsRow(label, value) {
    const row = element("div", {
        className: "profile-details__row"
    });

    const output = element("dd", {
        text: value
    });

    row.append(
        element("dt", {
            text: label
        }),

        output
    );

    return {
        element: row,
        output
    };
}

function getRoleLabel(profile) {
    if (profile.guest) {
        return "Guest";
    }

    if (!profile.registered) {
        return "Visitor";
    }

    return profile.role === "admin"
        ? "Admin - Local Demo"
        : "User";
}

function displayName(profile) {
    if (!profile.registered) {
        return "Welcome to RELEAF";
    }

    if (profile.guest) {
        return "Guest User";
    }

    return profile.name || "RELEAF User";
}

function createGardenActivity() {
    return createGardenActivityPanel();
}

export function createProfilePage({
    profile,
    onAccountAction
}) {
    const hasAccount =
        profile.registered &&
        !profile.guest &&
        Boolean(profile.name);

    const roleLabel = getRoleLabel(profile);

    const layout = createEducationalLayout({
        eyebrow: "YOUR RELEAF EXPERIENCE",

        title: "Profile Dashboard",

        description:
            "Manage your local profile and explore your personal learning and garden activity.",

        breadcrumbs: [
            {
                label: "Home",
                activity: "HomeActivity"
            },
            {
                label: "Profile"
            }
        ],

        meta: [
            roleLabel,
            "Local Profile"
        ]
    });

    const dashboard = element("div", {
        className: "profile-dashboard"
    });

    const identity = element("aside", {
        className: "profile-identity",
        attrs: {
            "aria-label": "Profile identity"
        }
    });

    const avatar = element("div", {
        className: "profile-identity__avatar",
        attrs: {
            "aria-hidden": "true"
        }
    });

    avatar.append(
        createIcon("ic_profile_faceless.svg")
    );

    const nameHeading = element("h2", {
        text: displayName(profile)
    });

    const actions = element("div", {
        className: "profile-identity__actions"
    });

    const feedback = element("p", {
        className: "profile-feedback",
        attrs: {
            role: "status",
            "aria-live": "polite"
        }
    });

    const error = element("p", {
        className:
            "profile-feedback profile-feedback--error",

        attrs: {
            role: "alert"
        }
    });

    if (profile.registered) {
        const signOut = element("button", {
            className: "btn btn-outline",
            text: "Sign Out",
            attrs: {
                type: "button"
            }
        });

        signOut.addEventListener("click", () => {
            error.textContent = "";

            try {
                onAccountAction("signout");

            } catch (cause) {
                error.textContent =
                    cause instanceof Error
                        ? cause.message
                        : "Unable to sign out.";
            }
        });

        actions.append(signOut);
    }

    if (!hasAccount) {
        actions.append(
            createEntryLink(
                "create",
                "Create an Account",
                true
            ),

            createEntryLink(
                "login",
                "Login"
            )
        );
    }

    actions.append(
        routeLink(
            "HomeActivity",
            "Return to Home",
            {
                className: "btn btn-primary"
            }
        )
    );

    identity.append(
        avatar,

        nameHeading,

        element("span", {
            className: "profile-role",
            text: roleLabel
        }),

        element("p", {
            text:
                "Your profile is managed locally within this browser."
        }),

        actions
    );

    const main = element("div", {
        className: "profile-dashboard__main"
    });

    const personal = createPanel(
        "Personal Information"
    );

    const details = element("dl", {
        className: "profile-details"
    });

    const nameRow = createDetailsRow(
        "Name",
        profile.name || "Not set"
    );

    details.append(
        nameRow.element,

        createDetailsRow(
            "Account Role",
            roleLabel
        ).element,

        createDetailsRow(
            "Account Type",
            hasAccount
                ? "Local demonstration account"
                : profile.guest
                    ? "Anonymous guest"
                    : "No active account"
        ).element
    );

    personal.append(details);

    if (hasAccount) {
        const form = element("form", {
            className: "profile-edit-form",
            attrs: {
                novalidate: ""
            }
        });

        const field = element("div", {
            className: "field"
        });

        const input = element("input", {
            attrs: {
                id: "profile-edit-name",
                type: "text",
                name: "profileName",
                required: "",
                autocomplete: "name",
                "aria-describedby": "profile-edit-status"
            }
        });

        input.value = profile.name;

        const profileChanges = new AbortController();
        identity.setAttribute("data-garden-live", "");
        identity.gardenDestroy = () => profileChanges.abort();
        window.addEventListener(ACCOUNT_DATA_EVENT, event => {
            if (event.detail?.source !== "shared") return;
            try {
                const updated = gardenAccounts.getProfile();
                if (updated.accountId !== profile.accountId) return;
                nameHeading.textContent = updated.name;
                nameRow.output.textContent = updated.name;
                if (document.activeElement !== input) input.value = updated.name;
            } catch { /* Existing profile feedback handles unavailable local storage. */ }
        }, { signal: profileChanges.signal });

        feedback.id = "profile-edit-status";

        field.append(
            element("label", {
                text: "Edit your name",

                attrs: {
                    for: "profile-edit-name"
                }
            }),

            input
        );

        const save = element("button", {
            className: "btn btn-primary",
            text: "Save Profile",
            attrs: {
                type: "submit"
            }
        });

        form.addEventListener("submit", event => {
            event.preventDefault();

            feedback.textContent = "";
            error.textContent = "";

            try {
                const updated = onAccountAction(
                    "rename",
                    {
                        name: input.value
                    }
                );

                input.value = updated.name;

                nameHeading.textContent = updated.name;

                nameRow.output.textContent = updated.name;

                input.removeAttribute(
                    "aria-invalid"
                );

                feedback.textContent =
                    "Your local profile has been updated.";

            } catch (cause) {
                input.setAttribute(
                    "aria-invalid",
                    "true"
                );

                error.textContent =
                    cause instanceof Error
                        ? cause.message
                        : "Unable to update your profile.";

                input.focus();
            }
        });

        input.addEventListener("input", () => {
            feedback.textContent = "";
            error.textContent = "";
            input.removeAttribute("aria-invalid");
        });

        form.append(
            field,
            save
        );

        personal.append(form);
    }

    personal.append(
        feedback,
        error
    );

    if (profile.storageUnavailable) {
        personal.append(
            createNotice(
                "Browser storage is unavailable or contains invalid account data. Account changes cannot be saved until this is resolved."
            )
        );
    }

    const account = createPanel(
        "Account Management"
    );

    account.append(
        element("p", {
            text:
                "Local accounts keep their password verification records and roles in this browser. When you link a shared account, its profile name and garden reminders also synchronize with the RELEAF backend."
        }),

        createNotice(
            profile.role === "admin" && hasAccount

                ? "Admin is a local demonstration role. It does not grant privileged access or secure administrator authorization."

                : "A local password helps prevent casual account selection, but anyone with access to this browser’s storage can bypass it. Do not use a password from another service."
        ),

        element("p", {
            text:
                "Your saved garden reminders are associated with this local profile. Use the reset control below to remove this profile and its garden records."
        })
    );

    account.append(createProfileReset(profile));

    main.append(
        personal,
        createConnectedAccountPanel(profile),
        createGardenActivity(),
        account
    );

    dashboard.append(
        identity,
        main
    );

    layout.body.append(dashboard);

    return layout.element;
}
