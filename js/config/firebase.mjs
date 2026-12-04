/**
 * Firebase Web configuration for the dedicated RELEAF staging project.
 * The Web API key is a public client identifier, not a service-account secret.
 * Restrict it by HTTP referrer and permitted APIs in Google Cloud Console.
 */
export const firebaseConfig = Object.freeze({
    apiKey: "AIzaSyABqGA-cJWNal4jAq4ZnWLOGYoUO8NtpE0",
    authDomain: "releaf-auth-staging.firebaseapp.com",
    projectId: "releaf-auth-staging",
    storageBucket: "releaf-auth-staging.firebasestorage.app",
    messagingSenderId: "167541918897",
    appId: "1:167541918897:web:f92fdf9d0a8907663e6690"
});
