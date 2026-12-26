# sarau

**Say the moment. Hear the music.** A free music plugin for Claude: describe what is going on, and get one link that plays songs to fit it, back to back.

[Website](https://sarau.izaias.xyz) · [Player](https://sarau.izaias.xyz/play) · [Plugin guide](plugin/README.md) · [Privacy](https://sarau.izaias.xyz/privacy)

![sarau. Say the moment. Hear the music.](site/assets/share.png)

## Use it

- **No install, any Claude plan:** type a moment at [sarau.izaias.xyz](https://sarau.izaias.xyz).
- **Claude app:** Plugins page, **Add**, **Add marketplace**, `iziuqo/sarau`.
- **Claude Code:** `/plugin install sarau --marketplace iziuqo/sarau`

## How it fits together

A mix lives entirely in its link, so there is no server, database, account or key.

```
your words → Claude + the play skill → link → player page → YouTube's embedded player
```

| Folder | What it is |
| --- | --- |
| `plugin/` | The plugin people install: written instructions only |
| `site/` | The website and player: plain HTML, CSS and JavaScript, no framework |
| `site/assets/mix.js` | The link format, used by the site and the tests |
| `site/assets/starters.js` | The starter mixes, used by the site and the plugin |
| `scripts/build.mjs` | Copies the starter mixes into the plugin and zips it for direct download |
| `test/` | Checks for the link format, the starters and the plugin files |

## Work on it

You need Node 22 or later. There is nothing to install.

```sh
npm test         # run the checks
npm run build    # after editing plugin/ or starters.js
npm run dev      # open the website locally
```

Vercel publishes `site/` on every push to `main`. To release the plugin, raise `version` in both `package.json` and `plugin/.claude-plugin/plugin.json`, run the build and tests, and push.

## Ground rules

- Playback uses YouTube's official player only. Nothing covers it, downloads from it, or blocks or skips its ads.
- No tracking and no accounts.
- Every video ID is matched to its title in search results, never written from memory.

## Made by

[Izaias Cavalcanti](https://izaias.xyz), design engineer, product designer and UX researcher, available for remote work. Know a team he would fit? [Refer him](https://sarau.izaias.xyz/#maker).

MIT licensed. The [Funnel](site/assets/fonts/OFL.txt) typefaces use the SIL Open Font License. Not affiliated with Anthropic or YouTube.
