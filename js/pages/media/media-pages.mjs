/**
 * RELEAF - Persistent Media Pages
 */

import {
    element,
    routeLink,
    createIcon
} from "../../utils/dom.mjs";

import {
    hrefFor
} from "../../core/router.mjs";

import {
    createEducationalLayout,
    createEmptyState
} from "../../components/education-layout.mjs";

import {
    mediaAccept,
    formatMediaSize
} from "../../services/session-media.mjs";

import {
    currentMediaOwner,
    mediaLibrary
} from "../../services/media-runtime.mjs";

import {
    createCameraCapture
} from "../../components/camera-capture.mjs";

import {
    createMediaScope,
    createStoredPreview,
    mediaButton,
    mediaError
} from "../../components/stored-media-view.mjs";

import {
    createNotificationsPage
} from "./notifications-page.mjs";

export const MEDIA_ROUTES = Object.freeze([
    "CameraActivity",
    "ImageActivity",
    "VideoActivity",
    "ImageViewerActivity",
    "VideoViewerActivity",
    "NotificationActivity"
]);

export const MEDIA_DESTINATIONS = Object.freeze({
    photo: Object.freeze({
        gallery: "ImageActivity",
        viewer: "ImageViewerActivity",
        label: "Photo Gallery"
    }),

    video: Object.freeze({
        gallery: "VideoActivity",
        viewer: "VideoViewerActivity",
        label: "Video Gallery"
    })
});

const HOME = {
    label: "Home",
    activity: "HomeActivity"
};

export function mediaViewerHref(kind, id) {
    const destination =
        MEDIA_DESTINATIONS[kind];

    if (!destination) {
        throw new Error("Unknown media category.");
    }

    return hrefFor(
        destination.viewer,
        { id }
    );
}

function createMediaNavigation(current) {
    const nav = element("nav", {
        className: "media-page-navigation",

        attrs: {
            "aria-label": "Media navigation"
        }
    });

    const records = [
        ["CameraActivity", "Camera", "ic_camera_24.svg"],

        ["ImageActivity", "Photos", "ic_photo_library_24.svg"],

        ["VideoActivity", "Videos", "ic_video_camera_24.svg"],

    ];

    for (const [activity, label, icon] of records) {
        const link = routeLink(
            activity,
            undefined
        );

        link.append(
            createIcon(icon),

            element("span", {
                text: label
            })
        );

        if (activity === current) {
            link.setAttribute(
                "aria-current",
                "page"
            );
        }

        nav.append(link);
    }

    return nav;
}

function notice(text) {
    return element("p", {
        className: "media-notice",
        text
    });
}

function statusNode() {
    return element("p", {
        className: "media-feedback",

        attrs: {
            role: "status",
            "aria-live": "polite",
            tabindex: "-1"
        }
    });
}

function scopedPage(
    layout,
    current,
    mount
) {
    layout.body.append(
        createMediaNavigation(current)
    );

    const content = element("div");

    layout.body.append(content);

    let ownerId;

    try {
        ownerId = currentMediaOwner();
    } catch (cause) {
        content.append(
            notice(mediaError(cause))
        );

        return {
            element: layout.element,
            destroy() {}
        };
    }

    if (!ownerId) {
        content.append(
            createEmptyState({
                title: "Choose a local profile",

                description:
                    "Select a User, Admin or guest profile before saving or viewing personal media.",

                activity: "ProfileActivity",

                actionLabel: "Open Profile"
            })
        );

        return {
            element: layout.element,
            destroy() {}
        };
    }

    const scope = createMediaScope(
        ownerId,

        () => {
            content.replaceChildren(
                notice(
                    "The active profile changed. Reopen this page before accessing media."
                )
            );
        }
    );

    try {
        mount(
            content,
            ownerId,
            scope
        );
    } catch (cause) {
        scope.destroy();

        content.replaceChildren(
            notice(mediaError(cause))
        );
    }

    return {
        element: layout.element,

        destroy() {
            scope.destroy();
        }
    };
}

function openViewer(record) {
    window.location.hash = mediaViewerHref(
        record.kind,
        record.id
    );
}

/* Camera and local file import */

function createImportPanel(ownerId, scope) {
    const panel = element("section", {
        className: "media-import-panel"
    });

    const status = statusNode();

    let saving = false;

    panel.append(
        element("h2", {
            text: "Add Local Media"
        }),

        element("p", {
            text:
                "Choose a photo or video from your device. Files are saved locally to your active profile."
        })
    );

    for (const kind of ["photo", "video"]) {
        const option = element("div", {
            className: "media-import-option"
        });

        const input = element("input", {
            attrs: {
                type: "file",
                id: `persistent-media-${kind}`,
                accept: mediaAccept(kind)
            }
        });

        input.addEventListener(
            "change",

            async () => {
                if (
                    !scope.check() ||
                    saving
                ) {
                    return;
                }

                const file = input.files?.[0];

                if (!file) return;

                saving = true;
                input.disabled = true;

                status.textContent =
                    "Saving media locally...";

                try {
                    const record =
                        await mediaLibrary.add(
                            ownerId,
                            kind,
                            file,
                            {
                                name: file.name,
                                source: "selected-file"
                            }
                        );

                    if (scope.check()) {
                        openViewer(record);
                    }

                } catch (cause) {
                    if (scope.check()) {
                        status.textContent =
                            mediaError(cause);
                    }

                } finally {
                    saving = false;

                    input.value = "";
                    input.disabled = false;
                }
            }
        );

        option.append(
            element("label", {
                text: kind === "photo"
                    ? "Choose a photo"
                    : "Choose a video",

                attrs: {
                    for: `persistent-media-${kind}`
                }
            }),

            input,

            element("p", {
                text:
                    "Supported formats only. Maximum file size: 50 MiB."
            })
        );

        panel.append(option);
    }

    panel.append(
        status,

        notice(
            "Media is stored in this browser, not uploaded to a server. Browser data clearing or storage eviction may remove saved files."
        ),

        routeLink(
            "ImageActivity",
            "Open Photo Gallery",
            {
                className: "btn btn-primary"
            }
        ),

        routeLink(
            "VideoActivity",
            "Open Video Gallery",
            {
                className: "btn btn-secondary"
            }
        )
    );

    return panel;
}

function createCameraPage() {
    const layout = createEducationalLayout({
        eyebrow: "CAPTURE. OBSERVE. LEARN.",

        title: "RELEAF Camera",

        description:
            "Capture plants, pests and garden observations or choose an existing local file.",

        breadcrumbs: [
            HOME,
            { label: "Camera" }
        ],

        meta: [
            "Local media storage"
        ]
    });

    return scopedPage(
        layout,

        "CameraActivity",

        (content, ownerId, scope) => {
            const grid = element("div", {
                className: "camera-layout"
            });

            const capture = createCameraCapture({
                ownerId,
                scope,

                onSaved: openViewer
            });

            scope.own(
                capture.destroy
            );

            grid.append(
                capture.element,

                createImportPanel(
                    ownerId,
                    scope
                )
            );

            content.append(grid);
        }
    );
}

/* Persistent photo and video galleries */

function createGalleryPage(kind) {
    const destination =
        MEDIA_DESTINATIONS[kind];

    const layout = createEducationalLayout({
        eyebrow: "YOUR VISUAL LEARNING JOURNEY",

        title: destination.label,

        description:
            "Explore the personal media saved to your current local profile.",

        breadcrumbs: [
            HOME,
            { label: destination.label }
        ],

        meta: [
            "Saved local media"
        ]
    });

    return scopedPage(
        layout,

        destination.gallery,

        (content, ownerId, scope) => {
            const heading = element("div", {
                className: "media-gallery-heading"
            });

            heading.append(
                element("h2", {
                    text: kind === "photo"
                        ? "My Saved Photos"
                        : "My Saved Videos"
                }),

                routeLink(
                    "CameraActivity",
                    "Add Media",
                    {
                        className: "btn btn-primary"
                    }
                )
            );

            const status = statusNode();

            const grid = element("div", {
                className: "media-gallery-grid"
            });

            let releases = [];
            let revision = 0;

            function releasePreviews() {
                for (const release of releases) {
                    release();
                }

                releases = [];
            }

            scope.own(
                releasePreviews
            );

            function createCard(record) {
                const card = element("article", {
                    className: "media-gallery-card"
                });

                const preview = createStoredPreview(
                    record
                );

                releases.push(
                    scope.own(preview.destroy)
                );

                const visual = element("div", {
                    className: "media-gallery-card__preview"
                });

                visual.append(
                    preview.element
                );

                const body = element("div", {
                    className: "media-gallery-card__body"
                });

                const open = element("a", {
                    className: "btn btn-primary",

                    text: kind === "photo"
                        ? "View Photo"
                        : "Play Video",

                    attrs: {
                        href: mediaViewerHref(
                            kind,
                            record.id
                        ),

                        "aria-label":
                            `Open ${record.name}`
                    }
                });

                const remove = mediaButton(
                    "Delete Saved Media",

                    async () => {
                        if (!scope.check()) return;

                        if (!window.confirm(
                            "Permanently delete this media from RELEAF's local library?"
                        )) {
                            return;
                        }

                        remove.disabled = true;

                        try {
                            await mediaLibrary.remove(
                                ownerId,
                                kind,
                                record.id
                            );

                            if (scope.check()) {
                                await render();

                                status.focus({
                                    preventScroll: true
                                });
                            }

                        } catch (cause) {
                            if (scope.check()) {
                                status.textContent =
                                    mediaError(cause);

                                remove.disabled = false;
                            }
                        }
                    },

                    "secondary"
                );

                body.append(
                    element("h3", {
                        text: record.name
                    }),

                    element("p", {
                        className:
                            "media-gallery-card__meta",

                        text:
                            `${formatMediaSize(record.size)} | Saved locally`
                    }),

                    open,
                    remove
                );

                card.append(
                    visual,
                    body
                );

                return card;
            }

            async function render() {
                const token = ++revision;

                status.textContent =
                    "Reading saved media...";

                try {
                    const records =
                        await mediaLibrary.list(
                            ownerId,
                            kind
                        );

                    if (
                        !scope.check() ||
                        revision !== token
                    ) {
                        return;
                    }

                    releasePreviews();

                    grid.replaceChildren();

                    if (!records.length) {
                        status.textContent =
                            "No saved media yet.";

                        grid.hidden = true;

                    } else {
                        grid.hidden = false;

                        grid.append(
                            ...records.map(createCard)
                        );

                        status.textContent =
                            `${records.length} saved ${kind === "photo" ? "photos" : "videos"}.`;
                    }

                } catch (cause) {
                    if (scope.check()) {
                        status.textContent =
                            mediaError(cause);
                    }
                }
            }

            content.append(
                heading,
                status,
                grid,

                notice(
                    "Deleting a saved RELEAF copy does not delete the original file from your device."
                )
            );

            render();
        }
    );
}

/* Persistent media viewers */

function createMediaViewer(kind, id) {
    const destination =
        MEDIA_DESTINATIONS[kind];

    const layout = createEducationalLayout({
        eyebrow: kind === "photo"
            ? "IMAGE VIEWER"
            : "VIDEO VIEWER",

        title: kind === "photo"
            ? "Saved Photo"
            : "Saved Video",

        breadcrumbs: [
            HOME,
            {
                label: destination.label,
                activity: destination.gallery
            },
            {
                label: "Media Viewer"
            }
        ]
    });

    return scopedPage(
        layout,

        destination.gallery,

        (content, ownerId, scope) => {
            const status = statusNode();

            status.textContent =
                "Reading saved media...";

            content.append(status);

            async function render() {
                try {
                    const record =
                        await mediaLibrary.get(
                            ownerId,
                            kind,
                            id
                        );

                    if (!scope.check()) return;

                    if (!record) {
                        status.textContent = "";

                        content.append(
                            createEmptyState({
                                title: "Media unavailable",

                                description:
                                    "The requested media does not exist in this profile's local library.",

                                activity: destination.gallery,

                                actionLabel:
                                    `Return to ${destination.label}`
                            })
                        );

                        return;
                    }

                    const viewer = element("section", {
                        className: "media-viewer"
                    });

                    const stage = element("div", {
                        className: "media-viewer__stage"
                    });

                    const preview =
                        createStoredPreview(
                            record,
                            { controls: true }
                        );

                    scope.own(
                        preview.destroy
                    );

                    stage.append(
                        preview.element
                    );

                    const information =
                        element("div", {
                            className: "media-viewer__details"
                        });

                    information.append(
                        element("h2", {
                            text: record.name
                        }),

                        element("p", {
                            text:
                                `Format: ${record.type}`
                        }),

                        element("p", {
                            text:
                                `Size: ${formatMediaSize(record.size)}`
                        }),

                        element("p", {
                            text:
                                `Saved: ${new Date(record.createdAt).toLocaleString()}`
                        }),

                        element("p", {
                            text:
                                "Storage: Local browser media library"
                        })
                    );

                    const actions = element("div", {
                        className: "media-viewer__actions"
                    });

                    const remove = mediaButton(
                        "Delete Saved Media",

                        async () => {
                            if (!scope.check()) return;

                            if (!window.confirm(
                                "Permanently delete this saved RELEAF media?"
                            )) {
                                return;
                            }

                            remove.disabled = true;

                            try {
                                await mediaLibrary.remove(
                                    ownerId,
                                    kind,
                                    id
                                );

                                if (scope.check()) {
                                    window.location.hash =
                                        hrefFor(
                                            destination.gallery
                                        );
                                }

                            } catch (cause) {
                                if (scope.check()) {
                                    status.textContent =
                                        mediaError(cause);

                                    remove.disabled = false;
                                }
                            }
                        },

                        "secondary"
                    );

                    actions.append(
                        routeLink(
                            destination.gallery,
                            `Back to ${destination.label}`,
                            {
                                className: "btn btn-primary"
                            }
                        ),

                        routeLink(
                            "CameraActivity",
                            "Add More Media",
                            {
                                className: "btn btn-secondary"
                            }
                        ),

                        remove
                    );

                    viewer.append(
                        stage,
                        information,
                        actions
                    );

                    status.textContent = "";

                    content.append(viewer);

                } catch (cause) {
                    if (scope.check()) {
                        status.textContent =
                            mediaError(cause);
                    }
                }
            }

            render();
        }
    );
}

/* Existing media route dispatch */

export function createMediaPage(result) {
    if (result.kind !== "route") {
        return null;
    }

    switch (result.route.activity) {
        case "CameraActivity":
            return createCameraPage();

        case "ImageActivity":
            return createGalleryPage("photo");

        case "VideoActivity":
            return createGalleryPage("video");

        case "ImageViewerActivity":
            return createMediaViewer(
                "photo",
                result.params.id
            );

        case "VideoViewerActivity":
            return createMediaViewer(
                "video",
                result.params.id
            );

        case "NotificationActivity":
            return {
                element: createNotificationsPage(),
                destroy() {}
            };

        default:
            return null;
    }
}
