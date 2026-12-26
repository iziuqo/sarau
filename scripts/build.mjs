/**
 * Writes the two files that are generated from other files:
 *   plugin/skills/play/references/starters.md   from site/assets/starters.js
 *   site/sarau.zip                              from plugin/
 */
import { execFileSync } from "node:child_process";
import { rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { STARTERS } from "../site/assets/starters.js";

const root = fileURLToPath(new URL("..", import.meta.url));

/** The song list that Claude reads. */
export function startersMarkdown() {
  const sections = STARTERS.map(({ name, prompt, songs }) =>
    [`## ${name}`, "", prompt, "", "| ID | Song | Artist |", "| --- | --- | --- |",
      ...songs.map((s) => `| \`${s.id}\` | ${s.title} | ${s.artist} |`)].join("\n"));
  return ["# Starter songs", "",
    "Video IDs already matched to their songs. Use any that fit, in any mix.", "",
    sections.join("\n\n"), ""].join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(`${root}plugin/skills/play/references/starters.md`, startersMarkdown());
  rmSync(`${root}site/sarau.zip`, { force: true });
  execFileSync("zip", ["-qrX", "../site/sarau.zip", ".", "-x", "*.DS_Store"], { cwd: `${root}plugin` });
}
