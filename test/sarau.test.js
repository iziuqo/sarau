import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { startersMarkdown } from "../scripts/build.mjs";
import { formatMix, parseMix, youtubeLink } from "../site/assets/mix.js";
import { STARTERS } from "../site/assets/starters.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("reads a link the way the skill writes it", () => {
  const mix = parseMix("#Night+coding/h0ffIJ7ZO4U~Sultans+of+Swing~Dire+Straits/2GZwbKnjRyE~Mas+Que+Nada~Sérgio+Mendes");
  assert.equal(mix.name, "Night coding");
  assert.deepEqual(mix.songs[1], { id: "2GZwbKnjRyE", title: "Mas Que Nada", artist: "Sérgio Mendes" });
});

test("survives a round trip with awkward characters", () => {
  const mix = { name: "A/B ~ (mix) + 100%", songs: [{ id: "-yXVufG5oV0", title: "Don't / Stop!", artist: "Earth, Wind & Fire" }] };
  assert.deepEqual(parseMix(formatMix(mix)), { ...mix, name: "A/B - (mix) + 100%" });
  assert.doesNotMatch(formatMix(mix), /[()\s]/, "must stay whole inside a Markdown link");
});

test("ignores bad IDs and empty or broken links", () => {
  for (const hash of ["", "#", "#Name", "#Name/short~a~b", "#Name/<script>xx~a~b"]) assert.equal(parseMix(hash), null);
  assert.equal(parseMix("#%E0%A4%A/h0ffIJ7ZO4U").songs[0].title, "Untitled song");
});

test("starter mixes are valid and round trip", () => {
  for (const { name, songs } of STARTERS) {
    assert.deepEqual(parseMix(formatMix({ name, songs })), { name, songs });
    assert.equal(new Set(songs.map((s) => s.id)).size, songs.length);
    assert.match(youtubeLink(songs), /video_ids=[\w-]{11},/);
  }
});

test("the plugin's starter list is up to date", () => {
  assert.equal(read("plugin/skills/play/references/starters.md"), startersMarkdown(), "run `npm run build`");
});

test("the example link in the skill plays", () => {
  const links = read("plugin/skills/play/SKILL.md").match(/https:\/\/sarau\.izaias\.xyz\/play#Night\S+/g);
  assert.equal(parseMix(new URL(links[0]).hash).songs.length, 2);
});

test("versions match", () => {
  assert.equal(JSON.parse(read("package.json")).version, JSON.parse(read("plugin/.claude-plugin/plugin.json")).version);
});
