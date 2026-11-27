import { ACCOUNTS } from "./data.js";

const SESSION_KEY = "demo-shop-session";

export function currentUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Returns { ok: true } or { ok: false, error }.
export function login(username, password) {
  const name = username.trim();
  if (!name && !password) return { ok: false, error: "Username and password are required." };
  if (!name) return { ok: false, error: "Username is required." };
  if (!password) return { ok: false, error: "Password is required." };

  const account = ACCOUNTS[name];
  if (!account || account.password !== password) {
    return { ok: false, error: "Username and password do not match any account." };
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify({ username: name, displayName: account.displayName }));
  if (account.locked) {
    return { ok: false, error: "Sorry, this account has been locked. Please contact support." };
  }
  return { ok: true };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

// Pages behind login call this first; it sends visitors without a session to the login page.
export function requireSession() {
  const user = currentUser();
  if (!user) {
    window.location.replace(`${import.meta.env.BASE_URL}index.html`);
    return null;
  }
  return user;
}
