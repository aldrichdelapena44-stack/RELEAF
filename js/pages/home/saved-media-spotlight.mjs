/**
 * RELEAF - Account-associated Homepage Media Spotlight
 */

import {
    element,
    routeLink,
    createIcon
} from "../../utils/dom.mjs";

import {
    currentMediaOwner,
    mediaLibrary
} from "../../services/media-runtime.mjs";

import {
    createMediaScope,
    createStoredPreview,
    mediaError
} from "../../components/stored-media-view.mjs";

export function createSavedMediaSpotlight({
    emptyTitle = "No video available yet"
} = {}) {
    const panel = element("div", {
        className:
            "video-spotlight video-spotlight--dynamic"
    });

    let scope = null;

    function showEmpty(title, description) {
        const icon = element("div", {
            className: "video-spotlight__icon"
        });

        icon.append(
            createIcon("ic_video_camera_24.svg")
        );

        panel.replaceChildren(
            element("span", {
                className: "video-spotlight__badge",
                text: "YOUR LOCAL MEDIA"
            }),

            icon,

            element("h3", {
                text: title
            }),

            element("p", {
                text: description
            }),

            routeLink(
                "CameraActivity",
                "Capture or Add Media",
                {
                    className: "btn btn-primary"
                }
            )
        );
    }

    function createRecord(record, ownerScope) {
        const section = element("section", {
            className: "spotlight-saved-record"
        });

        const preview = createStoredPreview(
            record,
            {
                controls: record.kind === "video"
            }
        );

        ownerScope.own(
            preview.destroy
        );

        section.append(
            element("h3", {
                text: record.kind === "photo"
                    ? "Latest Saved Photo"
                    : "Latest Saved Video"
            }),

            preview.element,

            element("p", {
                text: record.name
            }),

            routeLink(
                record.kind === "photo"
                    ? "ImageViewerActivity"
                    : "VideoViewerActivity",

                "Open Media",

                {
                    className: "btn btn-primary btn-small",

                    params: {
                        id: record.id
                    }
                }
            )
        );

        return section;
    }

    async function render() {
        let ownerId;

        try {
            ownerId = currentMediaOwner();
        } catch (cause) {
            showEmpty(
                "Local media unavailable",
                mediaError(cause)
            );

            return;
        }

        if (!ownerId) {
            showEmpty(
                "Your visual learning journey",

                "Choose a local account or guest profile to capture and view your own media."
            );

            return;
        }

        scope = createMediaScope(
            ownerId,

            () => {
                showEmpty(
                    "Profile changed",

                    "Reopen the homepage to view media from the active local profile."
                );
            }
        );

        showEmpty(
            "Checking saved media",

            "Looking for your locally saved photos and videos."
        );

        try {
            const records =
                await mediaLibrary.list(ownerId);

            if (!scope.check()) return;

            const photo = records.find(
                record => record.kind === "photo"
            );

            const video = records.find(
                record => record.kind === "video"
            );

            if (!photo && !video) {
                showEmpty(
                    emptyTitle,

                    "No photos or videos have been saved in this profile. Capture or select a local file to begin."
                );

                return;
            }

            const collection = element("div", {
                className: "spotlight-saved-collection"
            });

            if (video) {
                collection.append(
                    createRecord(video, scope)
                );
            }

            if (photo) {
                collection.append(
                    createRecord(photo, scope)
                );
            }

            panel.replaceChildren(
                element("span", {
                    className: "video-spotlight__badge",

                    text: "YOUR LATEST SAVED MEDIA"
                }),

                collection
            );

        } catch (cause) {
            if (scope.check()) {
                showEmpty(
                    "Media library unavailable",
                    mediaError(cause)
                );
            }
        }
    }

    render();

    return {
        element: panel,

        destroy() {
            scope?.destroy();
        }
    };
}
