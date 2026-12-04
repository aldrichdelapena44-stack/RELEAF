/**
 * RELEAF - Local Production Preview
 *
 * Development testing only.
 * Deploy dist using a proper HTTPS static host.
 */

import http from "node:http";

import {
    createReadStream,
    existsSync
} from "node:fs";

import {
    stat,
    realpath
} from "node:fs/promises";

import {
    resolve,
    relative,
    extname,
    isAbsolute
} from "node:path";

import {
    fileURLToPath
} from "node:url";

const root = fileURLToPath(
    new URL("../dist/", import.meta.url)
);

const port = Number(
    process.env.RELEAF_PREVIEW_PORT || 8088
);

if (
    !existsSync(resolve(root, "index.html")) ||
    !existsSync(resolve(root, "service-worker.js")) ||
    !existsSync(resolve(root, "release-report.json"))
) {
    throw new Error(
        "Run npm.cmd run build before starting production preview."
    );
}

const mimeTypes = {
    ".html": "text/html; charset=utf-8",

    ".js": "text/javascript; charset=utf-8",

    ".css": "text/css; charset=utf-8",

    ".json": "application/json; charset=utf-8",

    ".webmanifest": "application/manifest+json",

    ".png": "image/png",

    ".webp": "image/webp",

    ".jpg": "image/jpeg",

    ".jpeg": "image/jpeg",

    ".svg": "image/svg+xml",

    ".ico": "image/x-icon",

    ".woff2": "font/woff2",

    ".txt": "text/plain; charset=utf-8"
};

function insideRoot(filename) {
    const rel = relative(
        root,
        filename
    );

    return (
        rel !== ".." &&
        !rel.startsWith("../") &&
        !rel.startsWith("..\\") &&
        !isAbsolute(rel)
    );
}

function headers(response) {
    response.setHeader(
        "X-Content-Type-Options",
        "nosniff"
    );

    response.setHeader(
        "Referrer-Policy",
        "no-referrer"
    );

    response.setHeader(
        "Permissions-Policy",
        "camera=(self), microphone=(self), geolocation=()"
    );

    response.setHeader(
        "X-Frame-Options",
        "DENY"
    );
}

function fail(response, status, message) {
    response.writeHead(status, {
        "Content-Type":
            "text/plain; charset=utf-8"
    });

    response.end(message);
}

const server = http.createServer(
    async (request, response) => {
        headers(response);

        if (
            request.method !== "GET" &&
            request.method !== "HEAD"
        ) {
            fail(
                response,
                405,
                "Method not allowed"
            );

            return;
        }

        try {
            const url = new URL(
                request.url,
                `http://localhost:${port}`
            );

            let pathname = decodeURIComponent(
                url.pathname
            );

            if (pathname === "/") {
                pathname = "/index.html";
            }

            if (
                pathname.includes("\\") ||
                pathname.includes("\0")
            ) {
                fail(
                    response,
                    400,
                    "Invalid path"
                );

                return;
            }

            const target = resolve(
                root,
                `.${pathname}`
            );

            if (!insideRoot(target)) {
                fail(
                    response,
                    403,
                    "Forbidden"
                );

                return;
            }

            const actual = await realpath(target);

            if (!insideRoot(actual)) {
                fail(
                    response,
                    403,
                    "Forbidden"
                );

                return;
            }

            const information = await stat(actual);

            if (!information.isFile()) {
                fail(
                    response,
                    404,
                    "Not found"
                );

                return;
            }

            response.setHeader(
                "Content-Type",

                mimeTypes[extname(actual).toLowerCase()] ??
                    "application/octet-stream"
            );

            response.setHeader(
                "Content-Length",
                information.size
            );

            response.setHeader(
                "Cache-Control",
                "no-cache"
            );

            if (request.method === "HEAD") {
                response.end();

                return;
            }

            const stream = createReadStream(actual);

            stream.on(
                "error",
                () => response.destroy()
            );

            stream.pipe(response);

        } catch (cause) {
            fail(
                response,

                cause instanceof URIError
                    ? 400
                    : 404,

                "Resource unavailable"
            );
        }
    }
);

server.listen(
    port,
    "127.0.0.1",

    () => {
        console.log(
            `RELEAF production preview: http://localhost:${port}/`
        );

        console.log(
            "Serving compiled dist only."
        );
    }
);
