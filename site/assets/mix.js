/**
 * The mix format. A mix lives entirely in the part of a link after "#":
 *
 *   #Mix+name/VIDEOID~Song+title~Artist/VIDEOID~Song+title~Artist
 *
 * This module has no browser dependencies, so the tests can run it in Node.
 *
 * @typedef {{ id: string, title: string, artist: string }} Song
 * @typedef {{ name: string, songs: Song[] }} Mix
 */

const VIDEO_ID = /^[\w-]{11}$/;
const MAX_SONGS = 100;
const DEFAULT_NAME = "Your mix";

/** Turns one encoded piece of a link back into text. Bad encoding is kept as is. */
function decode(piece = "") {
  const spaced = piece.replaceAll("+", " ");
  try {
    return decodeURIComponent(spaced).trim();
  } catch {
    return spaced.trim();
  }
}

/** Makes text safe to put between the "/" and "~" separators of a link. */
function encode(text) {
  return encodeURIComponent(text.replaceAll("~", "-"))
    .replace(/[()'*!]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)
    .replaceAll("%20", "+");
}

/**
 * Reads a mix from a location hash.
 * @param {string} hash
 * @returns {Mix | null} null when the hash holds no playable song.
 */
export function parseMix(hash) {
  const [name, ...entries] = hash.replace(/^#/, "").split("/");
  const songs = entries
    .map((entry) => entry.split("~"))
    .filter(([id]) => VIDEO_ID.test(id))
    .slice(0, MAX_SONGS)
    .map(([id, title, artist]) => ({
      id,
      title: decode(title) || "Untitled song",
      artist: decode(artist),
    }));
  return songs.length ? { name: decode(name) || DEFAULT_NAME, songs } : null;
}

/**
 * Writes a mix as a location hash. The inverse of parseMix.
 * @param {Mix} mix
 */
export function formatMix({ name, songs }) {
  const entries = songs.map(({ id, title, artist }) => [id, encode(title), encode(artist)].join("~"));
  return `#${[encode(name), ...entries].join("/")}`;
}

/** Small preview picture of a video, served by YouTube. */
export const thumbnail = (id) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

/** Address of the same list on YouTube, for songs that cannot play elsewhere. */
export const youtubeLink = (songs) =>
  `https://www.youtube.com/watch_videos?video_ids=${songs.slice(0, 50).map((s) => s.id).join(",")}`;
