/**
 * RELEAF - Temporary Session Media Library
 *
 * Media stays in memory in the current application instance.
 * No server uploads and no persistent media storage.
 */

export const MEDIA_TYPES = Object.freeze({
    photo: Object.freeze([
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif",
        "image/avif"
    ]),

    video: Object.freeze([
        "video/mp4",
        "video/webm",
        "video/ogg",
        "video/quicktime"
    ])
});

export const MEDIA_LIMITS = Object.freeze({
    maxItems: 20,
    maxFileBytes: 50 * 1024 * 1024,
    maxTotalBytes: 200 * 1024 * 1024
});

export function mediaAccept(kind) {
    const types = MEDIA_TYPES[kind];

    if (!Array.isArray(types)) {
        throw new Error("Unsupported media category.");
    }

    return types.join(",");
}

export function formatMediaSize(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) {
        return "Unknown size";
    }

    if (bytes < 1024) {
        return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function createSessionMediaLibrary({
    urlApi = globalThis.URL,
    limits = MEDIA_LIMITS
} = {}) {

    const records = new Map();

    let sequence = 0;

    function totalBytes() {
        return [...records.values()].reduce(
            (total, record) => total + record.size,
            0
        );
    }

    function add(kind, file) {
        const types = MEDIA_TYPES[kind];

        if (!Array.isArray(types)) {
            throw new Error("Unsupported media category.");
        }

        if (!(file instanceof Blob)) {
            throw new TypeError("Please select a valid local file.");
        }

        if (!types.includes(file.type.toLowerCase())) {
            throw new Error(
                "Unsupported file format. Please choose a supported photo or video."
            );
        }

        if (file.size <= 0) {
            throw new Error("The selected file is empty.");
        }

        if (file.size > limits.maxFileBytes) {
            throw new Error("The selected file exceeds the preview size limit.");
        }

        if (records.size >= limits.maxItems) {
            throw new Error(
                "The temporary gallery is full. Remove an item before adding another."
            );
        }

        if (totalBytes() + file.size > limits.maxTotalBytes) {
            throw new Error(
                "The temporary media library has reached its total size limit."
            );
        }

        const url = urlApi.createObjectURL(file);

        const record = Object.freeze({
            id: `session-${++sequence}`,

            kind,

            name:
                typeof file.name === "string" && file.name.trim()
                    ? file.name
                    : "Local media preview",

            type: file.type,

            size: file.size,

            url,

            source: "selected-file",

            persistent: false
        });

        records.set(record.id, record);

        return record;
    }

    function list(kind) {
        return [...records.values()]
            .filter(record => record.kind === kind)
            .reverse();
    }

    function get(kind, id) {
        const record = records.get(id);

        return record?.kind === kind
            ? record
            : null;
    }

    function remove(kind, id) {
        const record = get(kind, id);

        if (!record) {
            return false;
        }

        records.delete(id);

        urlApi.revokeObjectURL(record.url);

        return true;
    }

    function clear() {
        for (const record of records.values()) {
            urlApi.revokeObjectURL(record.url);
        }

        records.clear();

        // Do not reuse old viewer identifiers.
    }

    return Object.freeze({
        add,
        list,
        get,
        remove,
        clear,
        totalBytes
    });
}

export const sessionMedia = createSessionMediaLibrary();
