// Public, browser-safe settings.
// Run  node template/setup.js  to generate this file for your event.
// The anon key is designed to be public — it can only call the quiz_* and workshop_*
// RPC functions, which validate everything server-side.
// Never put a secret key (sb_secret_...) or service_role key in this file.
window.BOB_QUIZ_CONFIG = {
  SUPABASE_URL:      "https://YOUR-PROJECT-REF.supabase.co",
  SUPABASE_ANON_KEY: "YOUR-SUPABASE-ANON-KEY",

  // ── Event metadata ──────────────────────────────────────────────────────────
  EVENT_NAME:        "My Tech Event Quiz",
  EVENT_TAGLINE:     "Beat the quiz. Build the skills.",
  EVENT_YEAR:        "2026",
  EVENT_CONTACT:     "organiser@example.com",
  TECH_NAME:         "Your Technology",
  LOGO_FILE:         "assets/bob-logo.png",
  BADGE_FILE:        "assets/qualicon-badge.svg",
  DATA_RETENTION_DAYS: 7,

  // ── Email validation ────────────────────────────────────────────────────────
  // Set EMAIL_DOMAINS to "" to allow any address.
  EMAIL_DOMAINS:     "ibm.com",
  EMAIL_REGEX:       "^[a-z0-9._%+'\\-]+@ibm\\.com$",
  EMAIL_HINT:        "you@ibm.com",

  // ── Quiz ────────────────────────────────────────────────────────────────────
  INCLUDE_QUIZ:      true,
  QUIZ_TITLE:        "Tech Quiz Challenge",
  QUIZ_SECONDS:      180,

  // ── Workshop ────────────────────────────────────────────────────────────────
  INCLUDE_WORKSHOP:  true,
  WORKSHOP_TITLE:    "Hands-On Workshop",
  SELF_PACED_URL:    "",

  // ── Hosting ─────────────────────────────────────────────────────────────────
  BASE_URL:          ""
};
