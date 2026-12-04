import test from "node:test";
import assert from "node:assert/strict";
import { createFirebaseSharedAuth } from "../js/services/firebase-shared-auth.mjs";

function makeHarness({ emailVerified = true, displayName = "marlon", signInError = null } = {}) {
    const calls = [];
    const user = {
        uid: "synthetic-firebase-uid",
        email: "releaf.synthetic@example.com",
        emailVerified,
        displayName
    };
    const auth = {
        currentUser: null,
        async authStateReady() {
            calls.push("authStateReady");
        }
    };
    const sdk = {
        async createUserWithEmailAndPassword(receivedAuth, email, password) {
            assert.equal(receivedAuth, auth);
            calls.push(["createUserWithEmailAndPassword", email, password]);
            auth.currentUser = user;
            return { user };
        },
        async signInWithEmailAndPassword(receivedAuth, email, password) {
            assert.equal(receivedAuth, auth);
            calls.push(["signInWithEmailAndPassword", email, password]);
            if (signInError) throw signInError;
            auth.currentUser = user;
            return { user };
        },
        async updateProfile(receivedUser, profile) {
            calls.push(["updateProfile", profile.displayName]);
            Object.assign(receivedUser, profile);
        },
        async sendEmailVerification(receivedUser) {
            calls.push(["sendEmailVerification", receivedUser.email]);
        },
        async getIdToken(receivedUser, forceRefresh) {
            calls.push(["getIdToken", forceRefresh]);
            assert.equal(receivedUser, user);
            return "synthetic-id-token";
        },
        async signOut(receivedAuth) {
            calls.push("signOut");
            receivedAuth.currentUser = null;
        },
        onAuthStateChanged(receivedAuth, next) {
            queueMicrotask(() => next(receivedAuth.currentUser));
            return () => {};
        }
    };

    return {
        auth,
        calls,
        user,
        service: createFirebaseSharedAuth({ auth, sdk })
    };
}

test("registration creates Firebase identity, sets username and sends verification, without retaining a signed-in session", async () => {
    const harness = makeHarness({ emailVerified: false, displayName: null });

    const result = await harness.service.register({
        email: "new.user@example.com",
        password: "a-very-long-synthetic-password-123",
        username: "newuser"
    });

    assert.deepEqual(result, { verificationSent: true });
    assert.ok(harness.calls.some(call => Array.isArray(call) && call[0] === "updateProfile" && call[1] === "newuser"));
    assert.ok(harness.calls.some(call => Array.isArray(call) && call[0] === "sendEmailVerification"));
    assert.equal(harness.auth.currentUser, null);
});

test("verified email/password sign-in returns a fresh Firebase ID token", async () => {
    const harness = makeHarness({ emailVerified: true });

    const result = await harness.service.signIn({
        email: "releaf.synthetic@example.com",
        password: "a-very-long-synthetic-password-123"
    });

    assert.equal(result.user, harness.user);
    assert.equal(result.idToken, "synthetic-id-token");
    assert.ok(harness.calls.some(call => Array.isArray(call) && call[0] === "getIdToken" && call[1] === true));
});

test("unverified email is sent a verification link and is not authenticated", async () => {
    const harness = makeHarness({ emailVerified: false });

    await assert.rejects(
        harness.service.signIn({
            email: "releaf.synthetic@example.com",
            password: "a-very-long-synthetic-password-123"
        }),
        /email address is not verified/i
    );

    assert.ok(harness.calls.some(call => Array.isArray(call) && call[0] === "sendEmailVerification"));
    assert.equal(harness.auth.currentUser, null);
});

test("invalid Firebase credentials are converted to a safe user-facing message", async () => {
    const harness = makeHarness({
        signInError: Object.assign(new Error("raw provider detail"), { code: "auth/invalid-credential" })
    });

    await assert.rejects(
        harness.service.signIn({
            email: "releaf.synthetic@example.com",
            password: "wrong-synthetic-password"
        }),
        error => {
            assert.equal(error.message, "The email address or password is incorrect.");
            assert.equal(error.message.includes("raw provider detail"), false);
            return true;
        }
    );
});

test("current user waits for Firebase Auth initial state", async () => {
    const harness = makeHarness({ emailVerified: true });
    harness.auth.currentUser = harness.user;

    const result = await harness.service.currentUser();

    assert.equal(result, harness.user);
    assert.ok(harness.calls.includes("authStateReady"));
});

test("D1-confirmed username can be saved as Firebase display name for session renewal", async () => {
    const harness = makeHarness({ emailVerified: true, displayName: null });
    harness.auth.currentUser = harness.user;

    await harness.service.updateDisplayName(harness.user, "marlon");

    assert.equal(harness.user.displayName, "marlon");
    assert.ok(harness.calls.some(call => Array.isArray(call) && call[0] === "updateProfile" && call[1] === "marlon"));
});

test("Firebase sign-out clears the persisted current user", async () => {
    const harness = makeHarness({ emailVerified: true });
    harness.auth.currentUser = harness.user;

    await harness.service.signOut();

    assert.equal(harness.auth.currentUser, null);
});
