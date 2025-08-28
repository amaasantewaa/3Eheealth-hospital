// Logic for login/register actions
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

// Redirect if already logged in
onAuthStateChanged(auth, (user) => {
  if (user) {
    location.replace("index.html");
  }
});

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = /** @type {HTMLInputElement} */ (document.getElementById("loginEmail")).value;
    const password = /** @type {HTMLInputElement} */ (document.getElementById("loginPassword")).value;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      location.replace("index.html");
    } catch (err) {
      alert(err.message);
    }
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = /** @type {HTMLInputElement} */ (document.getElementById("registerEmail")).value;
    const password = /** @type {HTMLInputElement} */ (document.getElementById("registerPassword")).value;
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      location.replace("index.html");
    } catch (err) {
      alert(err.message);
    }
  });
}

// Simple toggle between tabs
document.querySelectorAll("[data-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.getAttribute("data-tab");
    document.getElementById("loginPanel").style.display = tab === "login" ? "block" : "none";
    document.getElementById("registerPanel").style.display = tab === "register" ? "block" : "none";
  });
});
