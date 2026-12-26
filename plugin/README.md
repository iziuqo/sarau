# sarau

**Say the moment. Hear the music.**

sarau is a free plugin for Claude. You describe what is going on, and Claude picks songs that fit and gives you one link that plays them back to back. You change the mix by talking.

In Brazil, a *sarau* (sa-ROW, rhymes with "now") is an evening gathering where a host brings people together around music, poetry and conversation.

## Install

- **No install, any plan:** describe a moment at [sarau.izaias.xyz](https://sarau.izaias.xyz) and your own Claude opens with the request filled in.
- **Claude app:** open your Plugins page, choose **Add**, then **Add marketplace**, and enter `iziuqo/sarau`.
- **Claude Code:** run this line in a session.

```
/plugin install sarau --marketplace iziuqo/sarau
```

## Try it

- "Music for a pool party. Lots of kids, it's hot, nothing explicit."
- "I'm coding tonight. Mellow classic rock, nothing sleepy."
- "Slow Sunday breakfast, soft voices, a bit of Brazil."

Then steer it:

- "The second one was perfect. More like that."
- "Something more recent."
- "Add songs the kids can sing."

You can also start it directly with `/sarau:play`.

## How it works

1. Claude reads your description and chooses the songs.
2. Claude finds each song on YouTube with its web search.
3. Claude writes a link to the player at [sarau.izaias.xyz](https://sarau.izaias.xyz). The link holds the whole mix.
4. The player plays the songs with YouTube's official embedded player.

## What it runs, sends and stores

- The plugin is written instructions only. It has no code, hooks or server, and needs no account or key.
- Song searches go through Claude's own web search.
- The mix is in the part of the link after `#`, which browsers do not send to the website.
- The player has no analytics, ads or cookies of its own. It remembers your last mixes in your own browser.
- YouTube receives what it normally receives when you watch an embedded video. See the [privacy page](https://sarau.izaias.xyz/privacy).

## Good to know

- YouTube's own ads play as usual. sarau does not block or skip them.
- It is for personal listening. Shops, bars and public events need a licensed music service.
- A few videos cannot play outside YouTube or in some countries. The player skips to the next song.

## Troubleshooting

- **Nothing plays:** press play once. Browsers often block sound until you do.
- **A song is wrong or missing:** tell Claude which one, and it will replace it.
- **Only a few songs to choose from:** turn on web search in Claude.
- **Music stops when your phone locks:** embedded videos pause in the background on most phones. The player asks the phone to keep the screen on.

## Support and security

Open an issue at [github.com/iziuqo/sarau/issues](https://github.com/iziuqo/sarau/issues). For a security problem, open an issue that asks for a private contact and leave the details out.

## Made by

[Izaias Cavalcanti](https://izaias.xyz), design engineer, product designer and UX researcher, available for remote work. Know a team he would fit? [Refer him](https://sarau.izaias.xyz/#maker).

MIT licensed. sarau is an independent project, not affiliated with Anthropic or YouTube.
