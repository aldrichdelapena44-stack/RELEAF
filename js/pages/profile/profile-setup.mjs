/**
 * RELEAF - Local Account Entry Page
 */

import {
    element,
    routeLink
} from "../../utils/dom.mjs";

import {
    validateProfileName
} from "../../utils/validation.mjs";

import { validateLocalPassword } from "../../services/local-password.mjs";

import {
    ACCOUNT_ROLES
} from "../../services/account-service.mjs";

export function createProfileSetup({
    mode = "create",
    profile = {},
    onAction
}) {

    const isLogin = mode === "login";

    const page = element("section", {
        className: "profile-setup",

        attrs: {
            "aria-labelledby": "profile-setup-title"
        }
    });

    const card = element("div", {
        className: "profile-setup__card"
    });

    const visual = element("div", {
        className: "profile-setup__visual"
    });

    visual.append(

        element("img", {
            attrs: {
                src: "./img/banners/ic_greeting_bird.png",
                alt: "RELEAF mascot"
            }
        }),

        element("h2", {
            text: "Your greener tomorrow."
        }),

        element("p", {
            text: "Explore environmental knowledge at your own pace."
        })
    );

    const body = element("div", {
        className: "profile-setup__body"
    });

    const back = routeLink(
        "MainActivity",
        "Back to Welcome",
        { className: "profile-setup__back" }
    );

    const tabs = element("nav", {
        className: "account-tabs",

        attrs: {
            "aria-label": "Account options"
        }
    });

    for (const option of [
        ["create", "Create Account"],
        ["login", "Login"]
    ]) {

        const [value, label] = option;

        tabs.append(

            element("a", {
                text: label,

                attrs: {
                    href: `#/profile/setup?mode=${value}`,

                    "aria-current":
                        mode === value
                            ? "page"
                            : null
                }
            })
        );
    }

    body.append(
        back,
        tabs,

        element("span", {
            className: "eyebrow",

            text: isLogin
                ? "Welcome back"
                : "Make it yours"
        }),

        element("h1", {

            text: isLogin
                ? "Login to RELEAF"
                : "Create your account",

            attrs: {
                id: "profile-setup-title",
                tabindex: "-1"
            }
        }),

        element("p", {
            text: isLogin
                ? "Enter your local account name, role and password."
                : "Personalize your RELEAF learning experience."
        })
    );

    const form = element("form", {
        className: "profile-setup__form",

        attrs: {
            novalidate: ""
        }
    });

    const roles = element("fieldset", {
        className: "account-roles"
    });

    roles.append(
        element("legend", {
            text: "Select your role"
        })
    );

    const roleGrid = element("div", {
        className: "account-roles__grid"
    });

    for (const role of ACCOUNT_ROLES) {

        const radio = element("input", {

            attrs: {
                type: "radio",
                name: "role",
                value: role,
                required: ""
            }
        });

        radio.checked =
            role === (profile.role ?? "user");

        const label = element("label", {
            className: "role-option"
        });

        label.append(
            radio,
            element("span", {
                text: role === "admin"
                    ? "Admin"
                    : "User"
            })
        );

        roleGrid.append(label);
    }

    roles.append(roleGrid);

    const field = element("div", {
        className: "field"
    });

    const nameInput = element("input", {

        attrs: {
            id: "account-name",
            type: "text",
            name: "accountName",
            placeholder: "e.g., Juan",
            autocomplete: "username",
            required: "",
            "aria-describedby": "account-name-error"
        }
    });

    if (isLogin) {
        nameInput.value = profile.name ?? "";
    }

    const nameError = element("p", {
        className: "field-error",

        attrs: {
            id: "account-name-error",
            role: "alert"
        }
    });

    field.append(

        element("label", {
            text: "Your name",
            attrs: { for: "account-name" }
        }),

        nameInput,
        nameError
    );

    const passwordField = element("div", { className: "field" });
    const passwordInput = element("input", {
        attrs: {
            id: "account-password", type: "password", name: "password",
            autocomplete: isLogin ? "current-password" : "new-password",
            required: "", minlength: "8", maxlength: "128",
            placeholder: "Enter your password",
            "aria-describedby": "account-password-hint account-password-error"
        }
    });
    const passwordHint = element("p", {
        className: "account-password-hint", text: "8–128 characters. Use a unique password for this local demo.",
        attrs: { id: "account-password-hint" }
    });
    const passwordError = element("p", {
        className: "field-error", attrs: { id: "account-password-error", role: "alert" }
    });
    const toggle = element("button", {
        className: "account-password-toggle", text: "Show password",
        attrs: { type: "button", "aria-controls": "account-password account-password-confirm" }
    });
    const passwordLabel = element("div", { className: "account-password-label" });
    passwordLabel.append(element("label", { text: "Password", attrs: { for: "account-password" } }), toggle);
    passwordField.append(passwordLabel, passwordInput, passwordHint, passwordError);

    const confirmField = element("div", { className: "field account-password-confirm" });
    const confirmInput = element("input", {
        attrs: {
            id: "account-password-confirm", type: "password", name: "confirmPassword",
            autocomplete: "new-password", maxlength: "128", placeholder: "Re-enter your password",
            "aria-describedby": "account-password-confirm-error"
        }
    });
    const confirmError = element("p", {
        className: "field-error", attrs: { id: "account-password-confirm-error", role: "alert" }
    });
    confirmField.append(element("label", { text: "Confirm password", attrs: { for: "account-password-confirm" } }), confirmInput, confirmError);

    const legacyOption = element("label", { className: "account-legacy-option" });
    const legacyInput = element("input", { attrs: { type: "checkbox", name: "enrollLegacy" } });
    legacyOption.append(legacyInput, element("span", {
        text: "Set a password for an older passwordless local account (one time)"
    }));
    function updateConfirmation() {
        const required = !isLogin || legacyInput.checked;
        confirmField.hidden = !required;
        confirmInput.required = required;
        confirmInput.disabled = !required;
        passwordInput.autocomplete = required ? "new-password" : "current-password";
        if (!required) confirmInput.value = "";
        confirmError.textContent = "";
        confirmInput.removeAttribute("aria-invalid");
    }
    legacyInput.addEventListener("change", updateConfirmation);
    updateConfirmation();
    toggle.addEventListener("click", () => {
        const show = passwordInput.type === "password";
        passwordInput.type = confirmInput.type = show ? "text" : "password";
        toggle.textContent = show ? "Hide password" : "Show password";
    });
    for (const [input, message] of [[passwordInput, passwordError], [confirmInput, confirmError]]) {
        input.addEventListener("input", () => {
            input.removeAttribute("aria-invalid");
            message.textContent = "";
        });
    }

    const error = element("p", {
        className: "account-error",
        attrs: { role: "alert" }
    });

    const submit = element("button", {
        className: "btn btn-primary",

        text: isLogin
            ? "Login"
            : "Create Account",

        attrs: { type: "submit" }
    });

    const guest = element("button", {
        className: "btn btn-secondary",
        text: "Skip for now",
        attrs: { type: "button" }
    });

    let busy = false;
    async function execute(action, values = {}) {
        if (busy) return;
        busy = true;
        error.textContent = "";
        const controls = [submit, guest, toggle, nameInput, passwordInput, confirmInput, legacyInput,
            ...roleGrid.querySelectorAll("input")];
        const prior = controls.map(control => control.disabled);
        controls.forEach(control => { control.disabled = true; });
        form.setAttribute("aria-busy", "true");
        try {
            await onAction(action, values);
            passwordInput.value = confirmInput.value = "";
        } catch (cause) {
            error.textContent = cause instanceof Error ? cause.message : "The local account operation failed.";
        } finally {
            busy = false;
            controls.forEach((control, index) => { control.disabled = prior[index]; });
            form.removeAttribute("aria-busy");
        }
    }

    form.addEventListener("submit", event => {

        event.preventDefault();

        const result = validateProfileName(
            nameInput.value
        );

        nameError.textContent = result.message;

        if (!result.valid) {

            nameInput.setAttribute(
                "aria-invalid",
                "true"
            );

            nameInput.focus();

            return;
        }

        nameInput.removeAttribute(
            "aria-invalid"
        );

        try {
            validateLocalPassword(passwordInput.value);
        } catch (cause) {
            passwordError.textContent = cause.message;
            passwordInput.setAttribute("aria-invalid", "true");
            passwordInput.focus();
            return;
        }
        if (confirmInput.required && confirmInput.value !== passwordInput.value) {
            confirmError.textContent = "Passwords do not match.";
            confirmInput.setAttribute("aria-invalid", "true");
            confirmInput.focus();
            return;
        }
        const role = new FormData(form).get("role");

        execute(
            isLogin ? "login" : "create",
            {
                name: result.value,
                role,
                password: passwordInput.value,
                enrollLegacy: isLogin && legacyInput.checked
            }
        );
    });

    nameInput.addEventListener("input", () => {

        nameError.textContent = "";

        nameInput.removeAttribute(
            "aria-invalid"
        );
    });

    guest.addEventListener("click", () => {
        execute("guest");
    });

    form.append(roles, field, passwordField);
    if (isLogin) form.append(legacyOption);
    form.append(
        confirmField,
        submit,
        guest,
        error
    );

    body.append(

        form,

        element("p", {
            className: "account-notice",

            text: profile.storageUnavailable
                ? "Local storage is unavailable. Account changes cannot be saved until storage access is restored."
                : "Local demo only. Passwords are checked on this device using a salted hash. Older local accounts need one-time setup; there is no ownership verification or password recovery. Admin is a demonstration role, not a secure privilege."
        })
    );

    card.append(visual, body);
    page.append(card);

    return page;
}
