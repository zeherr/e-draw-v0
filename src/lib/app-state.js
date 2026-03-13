// App State Management using MongoDB with fallback to localStorage
// Central store for all application data

const KEYS = {
  entries: "rr_entries_v1",
  blocked: "rr_blocked_attempts_v1",
  pass: "rr_admin_password_v1",
  bypassHash: "rr_bypass_hash_v1",
  winner: "rr_winner_v1",
  winnersHistory: "rr_winners_history_v1",
  drawState: "rr_draw_state_v1",
  lang: "rr_lang_v1",
  registeredDevice: "rr_device_registered_v1"
};

const DEFAULT_PASSWORD = "admin2026";
const MAX_INVITES = 150;
const EVENT_NAME = "";

// Utility functions
function safeReadJson(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch (err) {
    return fallback;
  }
}

function hashString(input) {
  let hash = 5381;
  for (let i = 0; i < input.length; i += 1) {
    hash = ((hash << 5) + hash) ^ input.charCodeAt(i);
  }
  return Math.abs(hash >>> 0).toString(16).padStart(8, "0");
}

function getDeviceHash() {
  if (typeof navigator === "undefined") return "unknown";
  const payload = [
    navigator.userAgent,
    navigator.language,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    screen?.width || 0,
    screen?.height || 0,
    navigator.platform,
    navigator.hardwareConcurrency || "na"
  ].join("|");
  return hashString(payload);
}

// MongoDB API helper
// Settings management (localStorage only)
function getSetting(key, fallback) {
  return safeReadJson(key, fallback);
}

function setSetting(key, value) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

async function fetchEntries() {
  try {
    const res = await fetch('/api/entries');
    if (!res.ok) throw new Error('Failed to fetch entries');
    return await res.json();
  } catch (err) {
    return null;
  }
}

async function createEntry(entry) {
  try {
    const res = await fetch('/api/entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry)
    });
    if (!res.ok) throw new Error('Failed to create entry');
    return await res.json();
  } catch (err) {
    return null;
  }
}

// Entry management
export async function readEntries() {
  // First try MongoDB. If DB responds (even with []), trust it.
  const dbEntries = await fetchEntries();
  if (dbEntries !== null) {
    return dbEntries;
  }
  // Fallback to localStorage only when DB call fails.
  return safeReadJson(KEYS.entries, []);
}

export function writeEntries(entries) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.entries, JSON.stringify(entries));
}

export async function addEntry(entry) {
  const result = await createEntry(entry);
  if (!result) {
    // Fallback: add to localStorage
    const entries = safeReadJson(KEYS.entries, []);
    entries.push(entry);
    writeEntries(entries);
  }
}

export async function hasEntryForHash(hash) {
  const entries = await readEntries();
  return entries.find((item) => item.deviceHash === hash) || null;
}

// Blocked attempts (still using localStorage for now)
export function getBlockedAttempts() {
  const value = Number(localStorage.getItem?.(KEYS.blocked) || "0");
  return Number.isNaN(value) ? 0 : value;
}

export function addBlockedAttempt() {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.blocked, String(getBlockedAttempts() + 1));
}

export function resetBlockedAttempts() {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.blocked, "0");
}

// Admin password
export async function initializeDefaultPassword() {
  if (typeof window === "undefined") return;
  try {
    const existing = await fetchSettings('admin_password');
    if (!existing) {
      await saveSettings('admin_password', DEFAULT_PASSWORD);
    }
  } catch (err) {
    // Silent fail on initialization
  }
}

export async function getPassword() {
  if (typeof window === "undefined") return DEFAULT_PASSWORD;
  return getSetting(KEYS.pass, DEFAULT_PASSWORD);
}

export async function setPassword(value) {
  if (typeof window === "undefined") return;
  setSetting(KEYS.pass, value);
}

// Bypass hash
export async function getBypassHash() {
  if (typeof window === "undefined") return "";
  return getSetting(KEYS.bypassHash, "");
}

export async function setBypassHash(hashOrEmpty) {
  if (typeof window === "undefined") return;
  setSetting(KEYS.bypassHash, hashOrEmpty);
}

// Winner
export async function getWinner() {
  return getSetting(KEYS.winner, null);
}

export async function setWinner(winner) {
  if (typeof window === "undefined") return;
  setSetting(KEYS.winner, winner);
}

export async function clearWinner() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEYS.winner);
}

// Winners history for multi-round draws (prevents duplicate winners)
export async function getWinnersHistory() {
  if (typeof window === "undefined") return [];
  return getSetting(KEYS.winnersHistory, []);
}

export async function setWinnersHistory(history) {
  if (typeof window === "undefined") return;
  setSetting(KEYS.winnersHistory, history);
}

export async function addWinnerToHistory(winner) {
  if (!winner) return;
  const history = getSetting(KEYS.winnersHistory, []);
  const winnerKey = winner._id || winner.id || winner.deviceHash || winner.name;
  const exists = history.some((item) => {
    const itemKey = item._id || item.id || item.deviceHash || item.name;
    return itemKey === winnerKey;
  });
  if (exists) return;
  setSetting(KEYS.winnersHistory, [...history, winner]);
}

export async function clearWinnersHistory() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEYS.winnersHistory);
}

// Draw state
export function getDrawState() {
  return safeReadJson(KEYS.drawState, {
    spinning: false,
    currentName: "",
    winnerId: ""
  });
}

export function setDrawState(state) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.drawState, JSON.stringify(state));
}

export function clearDrawState() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEYS.drawState);
}

// Device registration tracking
export async function hasDeviceRegistered() {
  if (typeof window === "undefined") return false;
  
  const deviceHash = getDeviceHash();

  // Check authoritative entry source first.
  const entry = await hasEntryForHash(deviceHash);
  if (entry) {
    // Cache positive lookup for faster subsequent checks.
    markDeviceAsRegistered();
    return true;
  }

  // No entry exists: clear stale local registration marker.
  const registered = localStorage.getItem(KEYS.registeredDevice);
  if (registered === deviceHash) {
    clearDeviceRegistration();
  }
  
  return false;
}

export function markDeviceAsRegistered() {
  if (typeof window === "undefined") return;
  const deviceHash = getDeviceHash();
  localStorage.setItem(KEYS.registeredDevice, deviceHash);
}

export function clearDeviceRegistration() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEYS.registeredDevice);
}

// Utility exports
export function formatDate(iso) {
  return new Date(iso).toLocaleString();
}

export { KEYS, DEFAULT_PASSWORD, MAX_INVITES, EVENT_NAME, getDeviceHash, hashString };
