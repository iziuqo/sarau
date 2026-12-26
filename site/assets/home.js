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
  $("#mix-songs").replaceChildren(...songs.slice(0, 5).map(songRow));
}

function songRow({ id, title, artist }) {
  const row = document.createElement("li");
  const picture = Object.assign(new Image(80, 45), { src: thumbnail(id), alt: "", loading: "lazy" });
  const text = document.createElement("span");
  const strong = document.createElement("b");
  strong.textContent = title;
  text.append(strong, artist);
  row.append(picture, text);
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
