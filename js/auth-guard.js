// Redirect users to auth.html if not logged in
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

// Wait for Firebase to resolve current user; then guard
onAuthStateChanged(auth, (user) => {
  if (!user) {
    // Avoid redirect loop if we're already on auth.html
    if (!location.pathname.endsWith("auth.html")) {
      location.replace("auth.html");
    }
  }
});
