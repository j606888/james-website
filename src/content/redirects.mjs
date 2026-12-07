// Old /projects/<slug> → new /work/<slug>. Projects no longer shown map to null (→ /#work).
// Plain .mjs so next.config.mjs can import it.
export const OLD_PROJECT_SLUGS = {
  "dance-notes": "dance-note",
  eagletrade: "eagletrade",
  "12-street": "12-street",
  googoocard: "googoocard",
  jinnhorng: "jinnhorng",
  "sd-event": "sd-event",
  "dance-studio-websites": "dance-studio-websites",
  "claude-office": null,
};
