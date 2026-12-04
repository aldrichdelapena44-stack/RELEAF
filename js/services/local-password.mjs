/** Local demonstration passwords. Not server-side authentication. */
const ITERATIONS = 600000;
const SALT_BYTES = 16;
const HASH_BYTES = 32;

const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
const unhex = value => Uint8Array.from(value.match(/../g), b => parseInt(b, 16));

export function validateLocalPassword(password) {
    if (typeof password !== "string" || password.length < 8 || password.length > 128 || !password.trim()) {
        throw new Error("Use a password of 8–128 characters, not just spaces.");
    }
}

export function isPasswordRecord(record) {
    return Boolean(record && record.version === 1 &&
        record.algorithm === "PBKDF2-SHA256" && record.iterations === ITERATIONS &&
        typeof record.salt === "string" && /^[0-9a-f]{32}$/.test(record.salt) &&
        typeof record.hash === "string" && /^[0-9a-f]{64}$/.test(record.hash));
}

function browserCrypto() {
    if (!globalThis.crypto?.subtle || !globalThis.crypto?.getRandomValues) {
        throw new Error("Local password checking needs HTTPS or localhost in a supported browser.");
    }
    return globalThis.crypto;
}

async function derive(password, salt) {
    const crypto = browserCrypto();
    const key = await crypto.subtle.importKey(
        "raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]
    );
    return new Uint8Array(await crypto.subtle.deriveBits({
        name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS
    }, key, HASH_BYTES * 8));
}

export async function createPasswordRecord(password) {
    validateLocalPassword(password);
    const salt = browserCrypto().getRandomValues(new Uint8Array(SALT_BYTES));
    return {
        version: 1,
        algorithm: "PBKDF2-SHA256",
        iterations: ITERATIONS,
        salt: hex(salt),
        hash: hex(await derive(password, salt))
    };
}

export async function verifyLocalPassword(password, record) {
    validateLocalPassword(password);
    if (!isPasswordRecord(record)) throw new Error("Invalid local password record.");
    const actual = await derive(password, unhex(record.salt));
    const expected = unhex(record.hash);
    let difference = 0;
    for (let i = 0; i < HASH_BYTES; i++) difference |= actual[i] ^ expected[i];
    return difference === 0;
}
