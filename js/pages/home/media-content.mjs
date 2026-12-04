/**
 * RELEAF - Media Preview Content
 *
 * Educational previews are not user-captured media.
 * Actual media persistence will be integrated on Day 3.
 */

export const MEDIA_SHORTCUTS = Object.freeze([

    Object.freeze({
        title: "Open Camera",
        activity: "CameraActivity",
        icon: "ic_camera_24.svg"
    }),

    Object.freeze({
        title: "Photo Gallery",
        activity: "ImageActivity",
        icon: "ic_photo_library_24.svg"
    }),

    Object.freeze({
        title: "Video Gallery",
        activity: "VideoActivity",
        icon: "ic_video_camera_24.svg"
    })
]);


export function buildMediaPreviewContent(spotlights) {

    if (!Array.isArray(spotlights)) {

        throw new TypeError(
            "Educational preview records must be an array."
        );
    }

    const previews = spotlights.map(record => {

        if (
            typeof record.title !== "string" ||
            typeof record.description !== "string" ||
            typeof record.image !== "string" ||
            typeof record.activity !== "string"
        ) {

            throw new Error(
                "Invalid educational media preview."
            );
        }

        return {

            title: record.title,

            description: record.description,

            image: record.image,

            activity: record.activity,

            params: {
                ...record.params
            },

            source: "educational-preview"
        };
    });

    return {

        previews,

        shortcuts: MEDIA_SHORTCUTS,

        /*
         * No fabricated video URL.
         * Captured media is not connected during this batch.
         */

        video: null,

        mediaLibraryConnected: false
    };
}
