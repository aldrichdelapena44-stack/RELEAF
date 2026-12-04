/**
 * RELEAF - Production Offline Service Worker
 *
 * Release markers are replaced during Webpack compilation.
 * This source template is not deployed directly.
 */

const RELEASE = "__RELEAF_RELEASE__";

const PRECACHE = /*__RELEAF_FILES__*/ [];

const ALIASES = /*__RELEAF_ALIASES__*/ {};

const SCOPE = self.registration.scope;

const PREFIX = `releaf-static:${SCOPE}:`;

const CACHE = `${PREFIX}${RELEASE}`;

const INDEX = new URL(
    "index.html",
    SCOPE
).href;

const records = new Map(
    PRECACHE.map(item => [
        new URL(item.path, SCOPE).href,

        item
    ])
);

const aliases = new Map(
    Object.entries(ALIASES).map(
        ([original, derivative]) => [
            new URL(original, SCOPE).href,

            new URL(derivative, SCOPE).href
        ]
    )
);

function assetRequest(url, record) {
    return new Request(url, {
        method: "GET",

        credentials: "same-origin",

        redirect: "error",

        cache: "reload",

        integrity: record.integrity
    });
}

self.addEventListener("install", event => {
    event.waitUntil(
        (async () => {
            if (
                !/^[a-f0-9]{24}$/.test(RELEASE) ||
                !records.has(INDEX)
            ) {
                throw new Error(
                    "RELEAF offline release is incomplete."
                );
            }

            const cache = await caches.open(CACHE);

            try {
                await cache.addAll(
                    [...records.entries()].map(
                        ([url, record]) =>
                            assetRequest(url, record)
                    )
                );

            } catch (cause) {
                await caches.delete(CACHE);

                throw cause;
            }
        })()
    );

    /*
     * Do not force skipWaiting().
     *
     * Allow the existing release to remain active
     * until its browser tabs have closed.
     */
});

self.addEventListener("activate", event => {
    event.waitUntil(
        (async () => {
            const names = await caches.keys();

            await Promise.all(
                names
                    .filter(name =>
                        name.startsWith(PREFIX) &&
                        name !== CACHE
                    )
                    .map(name =>
                        caches.delete(name)
                    )
            );
        })()
    );
});

async function serveAsset(url) {
    const cache = await caches.open(CACHE);

    const stored = await cache.match(url);

    if (stored) {
        return stored;
    }

    const record = records.get(url);

    if (record) {
        try {
            const response = await fetch(
                assetRequest(url, record)
            );

            if (response.ok) {
                await cache.put(
                    url,
                    response.clone()
                );

                return response;
            }

        } catch {
            // The installed asset is unavailable.
        }
    }

    return new Response(
        "This RELEAF resource is unavailable offline.",
        {
            status: 503,

            headers: {
                "Content-Type":
                    "text/plain; charset=utf-8"
            }
        }
    );
}

self.addEventListener("fetch", event => {
    const request = event.request;

    if (
        request.method !== "GET" ||
        request.headers.has("range")
    ) {
        return;
    }

    const url = new URL(request.url);

    const scope = new URL(SCOPE);

    if (
        url.origin !== scope.origin ||
        !url.pathname.startsWith(scope.pathname)
    ) {
        return;
    }

    /*
     * RELEAF uses hash routes.
     * The address before the hash is the app shell.
     */

    if (
        request.mode === "navigate" &&
        (
            url.pathname === scope.pathname ||
            url.pathname ===
                new URL(INDEX).pathname
        )
    ) {
        event.respondWith(
            serveAsset(INDEX)
        );

        return;
    }

    const resolved =
        aliases.get(url.href) ?? url.href;

    if (!records.has(resolved)) {
        return;
    }

    event.respondWith(
        serveAsset(resolved)
    );
});
