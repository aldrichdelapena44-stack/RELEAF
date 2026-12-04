/**
 * RELEAF - Shared Persistent Media Runtime
 */

import {
    gardenAccounts
} from "./garden-runtime.mjs";

import {
    createIndexedMediaRepository,
    createMediaLibrary
} from "./indexed-media.mjs";

export function currentMediaOwner() {
    return gardenAccounts
        .getProfile()
        .accountId ?? null;
}

export const mediaLibrary = createMediaLibrary({
    repository:
        createIndexedMediaRepository(),

    getOwner:
        currentMediaOwner
});
