# Working on sarau

Read `README.md` first: it explains the folders and the ground rules.

- Run `npm run build` after changing `plugin/` or `site/assets/starters.js`, then `npm test`.
- The link format appears in three places that must agree: `site/assets/mix.js`, `site/assets/claude.js` and `plugin/skills/play/SKILL.md`.
- Keep the site free of frameworks and dependencies. Colours belong to the skies in `base.css`.
- Never place anything over the YouTube frame, and never add ad blocking or skipping. Both break YouTube's terms.
- `site/vercel.json` limits which sites the pages can load from. Update it when adding one.

## Set up on another Claude account

1. Ask Izaias for write access to `iziuqo/sarau` on GitHub.
2. In Claude, connect GitHub and open the repository in a new session or project.
3. Push to `main` to publish. Vercel deploys by itself, so no Vercel account is needed.
