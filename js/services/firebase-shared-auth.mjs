import {
    getApp,
    getApps,
    initializeApp
} from "firebase/app";
import {
    browserLocalPersistence,
    createUserWithEmailAndPassword,
    getAuth,
    getIdToken,
    indexedDBLocalPersistence,
    onAuthStateChanged,
    sendEmailVerification,
    setPersistence,
    signInWithEmailAndPassword,
    signOut,
    updateProfile
} from "firebase/auth";
import { firebaseConfig } from "../config/firebase.mjs";

function friendlyAuthError(error) {
    const code = String(error?.code || "");
    const messages = {
        "auth/invalid-email": "Enter a valid email address.",
        "auth/invalid-credential": "The email address or password is incorrect.",
        "auth/user-not-found": "The email address or password is incorrect.",
        "auth/wrong-password": "The email address or password is incorrect.",
        "auth/email-already-in-use": "That email address already has a shared account. Sign in instead.",
        "auth/weak-password": "Choose a stronger shared password.",
        "auth/password-does-not-meet-requirements": "Your password does not meet the shared-account password requirements.",
        "auth/too-many-requests": "Too many attempts. Wait a while before trying again.",
        "auth/network-request-failed": "Cannot reach Firebase Authentication. Check your connection and try again.",
        "auth/operation-not-allowed": "Email and password sign-in is not enabled for the RELEAF staging project.",
        "auth/unauthorized-domain": "This RELEAF domain is not authorized in Firebase Authentication.",
        "auth/user-disabled": "This shared account has been disabled. Contact the RELEAF administrator."
    };
    return new Error(messages[code] || "Firebase Authentication could not complete the request. Check your details and try again.");
}

/**
 * Injectable Firebase Auth adapter. The factory is exported so tests can
 * exercise the registration, verification, sign-in and persistence rules
 * without creating real Firebase accounts.
 */
export function createFirebaseSharedAuth({ auth, sdk, persistenceReady = Promise.resolve() }) {
    if (!auth || !sdk) throw new TypeError("Firebase Auth dependencies are required.");

    let readyPromise;
    async function ready() {
        if (!readyPromise) {
            readyPromise = Promise.resolve(persistenceReady).then(async () => {
                if (typeof auth.authStateReady === "function") {
                    await auth.authStateReady();
                    return;
                }
                if (typeof sdk.onAuthStateChanged === "function") {
                    await new Promise((resolve, reject) => {
                        let unsubscribe = () => {};
                        unsubscribe = sdk.onAuthStateChanged(
                            auth,
                            () => { unsubscribe(); resolve(); },
                            error => { unsubscribe(); reject(error); }
                        );
                    });
                }
            });
        }
        return readyPromise;
    }

    async function signOutQuietly() {
        try {
            if (auth.currentUser) await sdk.signOut(auth);
        } catch {
            // Do not hide the primary registration or verification result.
        }
    }

    return Object.freeze({
        async register({ email, password, username }) {
            await ready();
            try {
                const credential = await sdk.createUserWithEmailAndPassword(auth, email, password);
                await sdk.updateProfile(credential.user, { displayName: username });
                await sdk.sendEmailVerification(credential.user);
                await signOutQuietly();
                return { verificationSent: true };
            } catch (error) {
                await signOutQuietly();
                throw friendlyAuthError(error);
            }
        },

        async signIn({ email, password }) {
            await ready();
            let credential;
            try {
                credential = await sdk.signInWithEmailAndPassword(auth, email, password);
            } catch (error) {
                throw friendlyAuthError(error);
            }

            const user = credential.user;
            if (!user?.emailVerified) {
                let verificationError = null;
                try {
                    await sdk.sendEmailVerification(user);
                } catch (error) {
                    verificationError = friendlyAuthError(error);
                }
                await signOutQuietly();
                if (verificationError) {
                    throw new Error(`Your email address is not verified. We could not send another verification email: ${verificationError.message}`);
                }
                throw new Error("Your email address is not verified. We sent a fresh verification email. Verify it, then sign in again.");
            }

            try {
                const idToken = await sdk.getIdToken(user, true);
                return { user, idToken };
            } catch (error) {
                throw friendlyAuthError(error);
            }
        },

        async currentUser() {
            await ready();
            return auth.currentUser ?? null;
        },

        async getIdToken(user) {
            await ready();
            if (!user || user !== auth.currentUser) {
                throw new Error("The Firebase shared-account session is no longer available. Sign in again.");
            }
            try {
                return await sdk.getIdToken(user, true);
            } catch (error) {
                throw friendlyAuthError(error);
            }
        },

        async updateDisplayName(user, username) {
            await ready();
            if (!user || user !== auth.currentUser) return;
            try {
                await sdk.updateProfile(user, { displayName: username });
            } catch {
                // The D1 session is already established. Display name only
                // supports automatic session renewal on a later visit.
            }
        },

        async signOut() {
            await ready();
            try {
                await sdk.signOut(auth);
            } catch (error) {
                throw friendlyAuthError(error);
            }
        }
    });
}

let singleton;

export function getFirebaseSharedAuth() {
    if (singleton) return singleton;

    const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const persistenceReady = setPersistence(auth, indexedDBLocalPersistence)
        .catch(() => setPersistence(auth, browserLocalPersistence));

    singleton = createFirebaseSharedAuth({
        auth,
        persistenceReady,
        sdk: {
            createUserWithEmailAndPassword,
            getIdToken,
            onAuthStateChanged,
            sendEmailVerification,
            signInWithEmailAndPassword,
            signOut,
            updateProfile
        }
    });

    return singleton;
}
