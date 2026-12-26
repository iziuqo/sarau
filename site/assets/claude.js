/**
 * Hands a request to the visitor's own Claude, on any plan. The website never
 * sees their account: it only opens claude.ai with the message box filled in.
 */
const FORMAT = "https://sarau.izaias.xyz/play#Mix+name/ID~Song+title~Artist/ID~Song+title~Artist";

const RULES = `Find each new song on YouTube with web search, one search per song, and take the 11-character ID from the address of the official video. Never guess an ID. If you can't find a song, swap it.

Then give me one link in exactly this format. The sarau player reads the whole mix from it:
${FORMAT}
Write + for spaces, and use only letters, digits, + and - in the names.

Reply with that link, one sentence about the mix, and nothing else. When I ask for a change, keep what I liked and send a new link.`;

/** The request for a new mix. */
export const newMixRequest = (moment) =>
  `Make me a music mix for this moment: ${moment}\n\nChoose 12 songs that fit. ${RULES}`;

/** The request to change a mix, written by the player. */
export const changeMixRequest = ({ link, more, less, note }) =>
  [
    "Change my sarau mix.",
    more.length && `More like: ${more.join("; ")}.`,
    less.length && `I removed: ${less.join("; ")}. Avoid songs like them.`,
    note && `Also: ${note}`,
    `Current mix: ${link}`,
    `\nKeep the songs already in the link unless they clash with the above, and bring it back to 12. ${RULES}`,
  ].filter(Boolean).join("\n");

/** Opens Claude with the request, and copies it in case the box opens empty. */
export function openInClaude(request) {
  navigator.clipboard?.writeText(request).catch(() => {});
  window.open(`https://claude.ai/new?q=${encodeURIComponent(request)}`, "_blank", "noopener");
}
