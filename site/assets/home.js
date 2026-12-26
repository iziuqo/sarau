/** The home page: the request box, the moods that change the sky, copy buttons. */
import { newMixRequest, openInClaude } from "./claude.js";
import { formatMix, thumbnail } from "./mix.js";
import { STARTERS } from "./starters.js";

const $ = (selector) => document.querySelector(selector);

/** Shows one starter mix and lights the page to match it. */
function showMood(index) {
  const { sky, name, prompt, songs } = STARTERS[index];
  document.documentElement.dataset.sky = sky;
  document.querySelectorAll(".mood").forEach((button, i) => button.setAttribute("aria-pressed", i === index));
  $("#mix-name").textContent = name;
  $("#mix-prompt").textContent = `“${prompt}”`;
  $("#mix-link").href = `/play${formatMix({ name, songs })}`;
  $("#mix-cover").replaceChildren(...songs.slice(0, 4).map(({ id }) => picture(id, 84, 84)));
  $("#mix-songs").replaceChildren(...songs.slice(0, 6).map((song, i) => songRow(song, { name, songs: [...songs.slice(i), ...songs.slice(0, i)] })));
}

const picture = (id, width, height) => Object.assign(new Image(width, height), { src: thumbnail(id), alt: "", loading: "lazy" });

/** A song that opens the player with the mix starting there. */
function songRow({ id, title, artist }, mix) {
  const row = document.createElement("li");
  const link = Object.assign(document.createElement("a"), { href: `/play${formatMix(mix)}` });
  const text = document.createElement("span");
  const strong = document.createElement("b");
  strong.textContent = title;
  text.append(strong, artist);
  link.append(picture(id, 80, 45), text);
  row.append(link);
  return row;
}

document.querySelectorAll(".mood").forEach((button, index) => button.addEventListener("click", () => showMood(index)));

$(".composer").addEventListener("submit", (event) => {
  event.preventDefault();
  const moment = $("#moment").value.trim();
  if (!moment) return $("#moment").focus();
  openInClaude(newMixRequest(moment));
  $(".composer-note").textContent = "Claude opened in a new tab. Press send there. If the box is empty, paste: your request is copied.";
});

document.querySelectorAll("[data-copy]").forEach((button) =>
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = "Copied";
    setTimeout(() => { button.textContent = "Copy"; }, 2000);
  }));

showMood(0);
