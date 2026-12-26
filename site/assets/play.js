/**
 * The player page. The mix comes from the link (see mix.js), and playback uses
 * YouTube's official IFrame Player API. sarau keeps its own queue, so that songs
 * which cannot play here are passed over and removed songs leave the link.
 */
import { changeMixRequest, openInClaude } from "./claude.js";
import { formatMix, parseMix, thumbnail, youtubeLink } from "./mix.js";
import { STARTERS } from "./starters.js";

const $ = (selector) => document.querySelector(selector);
const label = ({ title, artist }) => (artist ? `${title} by ${artist}` : title);

/** Everything that changes while the page is open. */
const state = {
  /** @type {import("./mix.js").Mix} */ mix: null,
  index: 0,
  more: new Set(),        // songs marked "More like this"
  less: [],               // songs removed with "Not this one"
  unavailable: new Set(), // IDs that YouTube refused to play here
};

let player = null;
let playerReady = false;

/* ---------- Recent mixes, kept in this browser only ---------- */

const RECENT_KEY = "sarau.recent";
const RECENT_LIMIT = 6;

function recentMixes() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY)).map(parseMix).filter(Boolean);
  } catch {
    return []; // nothing saved yet, or storage is blocked
  }
}

function rememberMix(mix) {
  const others = recentMixes().filter(({ name }) => name !== mix.name);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify([mix, ...others].slice(0, RECENT_LIMIT).map(formatMix)));
  } catch { /* the player works without it */ }
}

/* ---------- Drawing ---------- */

/** The sky follows the mix if it is a starter, and the visitor's clock otherwise. */
function skyFor(name) {
  const starter = STARTERS.find((mix) => mix.name === name);
  if (starter) return starter.sky;
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return "morning";
  return hour >= 11 && hour < 18 ? "noon" : "night";
}

function element(tag, properties = {}, ...children) {
  const node = Object.assign(document.createElement(tag), properties);
  node.append(...children);
  return node;
}

function drawShelf() {
  document.documentElement.dataset.sky = skyFor("");
  const recent = recentMixes();
  const names = new Set(recent.map(({ name }) => name));
  const mixes = [...recent, ...STARTERS.filter(({ name }) => !names.has(name))];
  $("#shelf").replaceChildren(...mixes.map((mix) =>
    element("li", {},
      element("a", { href: formatMix(mix) },
        element("div", {}, ...mix.songs.slice(0, 4).map(({ id }) => element("img", { src: thumbnail(id), alt: "", width: 320, height: 180 }))),
        element("h3", { textContent: mix.name }),
        element("span", { className: "quiet", textContent: `${mix.songs.length} songs` })))));
}

function drawRoom() {
  const { mix, index, more, less, unavailable } = state;
  const song = mix.songs[index];
  document.title = `${label(song)} · sarau`;
  $("#mix-name").textContent = mix.name;
  $("#title").textContent = song.title;
  $("#artist").textContent = song.artist;
  $("#count").textContent = `Song ${index + 1} of ${mix.songs.length}`;
  $("#more").setAttribute("aria-pressed", more.has(song));
  $("#less").disabled = mix.songs.length === 1;
  $("#outside").href = youtubeLink(mix.songs);
  $("#marks").textContent = more.size || less.length
    ? `(${more.size} liked, ${less.length} removed)` : "what to change";

  // One light per song, with a larger one for the song that is playing.
  document.querySelectorAll(".dial circle").forEach((circle) => circle.setAttribute("pathLength", mix.songs.length));
  $(".dial .current").style.strokeDasharray = `0 ${mix.songs.length}`;
  $(".dial .current").style.strokeDashoffset = -index;

  $("#queue").replaceChildren(...mix.songs.map((item, i) => {
    const row = element("button", { type: "button", className: unavailable.has(item.id) ? "unavailable" : "", onclick: () => playSong(i) },
      element("img", { src: thumbnail(item.id), alt: "", width: 64, height: 36 }),
      element("span", {},
        element("b", { textContent: item.title }),
        element("small", { textContent: unavailable.has(item.id) ? "Can’t play here" : item.artist })));
    row.setAttribute("aria-current", i === index);
    return element("li", {}, row);
  }));
  const current = $('#queue [aria-current="true"]').parentElement;
  $("#queue").scrollTo({ top: current.offsetTop - $("#queue").offsetTop - 6 });
}

/** Shows a short message, with an optional action such as Undo. */
function notify(message, action) {
  $("#notice").replaceChildren(message);
  if (action) $("#notice").append(" ", element("button", { type: "button", textContent: action.label, onclick: action.run }));
}

/* ---------- Playback ---------- */

function playSong(index) {
  state.index = index;
  drawRoom();
  if (playerReady) player.loadVideoById(state.mix.songs[index].id);
}

/** Moves to the nearest playable song in a direction, going round the list. */
function step(direction) {
  const { songs } = state.mix;
  for (let distance = 1; distance <= songs.length; distance += 1) {
    const index = (state.index + direction * distance + songs.length * distance) % songs.length;
    if (!state.unavailable.has(songs[index].id)) return playSong(index);
  }
  notify("None of these songs can play here. Try the YouTube link below the list, or ask Claude for other versions.");
}

const next = () => step(1);
const previous = () => step(-1);

function toggle() {
  if (!playerReady) return;
  if (player.getPlayerState() === YT.PlayerState.PLAYING) player.pauseVideo();
  else player.playVideo();
}

function onStateChange({ data }) {
  const playing = data === YT.PlayerState.PLAYING;
  if (data === YT.PlayerState.ENDED) return next();
  if (data === YT.PlayerState.BUFFERING) return;
  $("#toggle").classList.toggle("playing", playing);
  $("#toggle").setAttribute("aria-label", playing ? "Pause" : "Play");
  keepScreenOn(playing);
}

function onError() {
  const song = state.mix.songs[state.index];
  state.unavailable.add(song.id);
  notify(`${label(song)} can’t play here, so it was passed over.`);
  next();
}

/** Loads YouTube's player script once, then starts the current song. */
function startPlayer() {
  if (player) return playSong(0);
  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player("player", {
      videoId: state.mix.songs[state.index].id,
      playerVars: { autoplay: 1, playsinline: 1, rel: 0, origin: location.origin },
      events: {
        onReady: () => { playerReady = true; },
        onStateChange,
        onError,
        onAutoplayBlocked: () => notify("Press play to start. Your browser waits for you before it plays sound."),
      },
    });
  };
  document.head.append(element("script", {
    src: "https://www.youtube.com/iframe_api",
    onerror: () => notify("YouTube didn’t load. Check your connection or content blocker, then reload."),
  }));
}

/** Phones pause embedded videos when the screen locks, so ask them not to lock. */
let screenLock = null;
async function keepScreenOn(on) {
  try {
    if (on) screenLock ??= await navigator.wakeLock?.request("screen");
    else { await screenLock?.release(); screenLock = null; }
  } catch { screenLock = null; } // not supported, or refused on low battery
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") screenLock = null; // the browser dropped it
  else if (playerReady && player.getPlayerState() === YT.PlayerState.PLAYING) keepScreenOn(true);
});

/* ---------- Taste ---------- */

/** Puts the current list in the address bar, so that sharing and reloading keep it. */
function saveMix() {
  history.replaceState(null, "", formatMix(state.mix));
  rememberMix(state.mix);
}

function toggleMore() {
  const song = state.mix.songs[state.index];
  if (!state.more.delete(song)) state.more.add(song);
  drawRoom();
}

function removeCurrent() {
  const { mix, index, more, less } = state;
  const [song] = mix.songs.splice(index, 1);
  const wasLiked = more.delete(song);
  less.push(song);
  state.index = index - 1; // so that the next song is the one that followed
  saveMix();
  next();
  notify(`Removed ${label(song)}.`, {
    label: "Undo",
    run() {
      mix.songs.splice(index, 0, song);
      less.splice(less.indexOf(song), 1);
      if (wasLiked) more.add(song);
      saveMix();
      playSong(index);
      notify("");
    },
  });
}

function tellClaude(event) {
  event.preventDefault();
  openInClaude(changeMixRequest({
    link: location.href,
    more: [...state.more].map(label),
    less: state.less.map(label),
    note: $("#note").value.trim(),
  }));
  notify("Claude opened in a new tab. Press send there. If the box is empty, paste: your request is copied.");
}

async function share() {
  const link = { title: `${state.mix.name} · sarau`, url: location.href };
  try {
    if (navigator.share) return await navigator.share(link);
    await navigator.clipboard.writeText(link.url);
    notify("Link copied.");
  } catch { /* the visitor closed the share sheet */ }
}

/* ---------- Start ---------- */

/** Opens whatever the link asks for: a mix, or the shelf when there is none. */
function open() {
  const mix = parseMix(location.hash);
  $("#pick").hidden = Boolean(mix);
  $("#room").hidden = $("#share").hidden = !mix;
  if (!mix) {
    if (playerReady) player.stopVideo();
    return drawShelf();
  }
  Object.assign(state, { mix, index: 0, more: new Set(), less: [], unavailable: new Set() });
  document.documentElement.dataset.sky = skyFor(mix.name);
  rememberMix(mix);
  drawRoom();
  startPlayer();
}

$("#previous").onclick = previous;
$("#toggle").onclick = toggle;
$("#next").onclick = next;
$("#more").onclick = toggleMore;
$("#less").onclick = removeCurrent;
$("#share").onclick = share;
$(".tell").onsubmit = tellClaude;
window.addEventListener("hashchange", open);
open();
