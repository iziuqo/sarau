/**
 * The starter mixes: shown on the website and bundled with the plugin.
 * After editing, run `npm run build` to refresh the plugin's copy.
 *
 * `sky` names the colour scheme in base.css. Every ID was matched to its title
 * in search results; keep it that way when adding songs.
 */
const song = (id, title, artist) => ({ id, title, artist });

export const STARTERS = [
  {
    sky: "night",
    name: "Night coding",
    prompt: "I'm coding tonight. Mellow classic rock, nothing sleepy.",
    songs: [
      song("h0ffIJ7ZO4U", "Sultans of Swing", "Dire Straits"),
      song("TnGzgenHpvU", "Long Train Runnin'", "The Doobie Brothers"),
      song("Fo6aKnRnBxM", "Baker Street", "Gerry Rafferty"),
      song("ozl3L9fhKtE", "Go Your Own Way", "Fleetwood Mac"),
      song("-yXVufG5oV0", "On the Beach", "Chris Rea"),
      song("kd9TlGDZGkI", "Walk of Life", "Dire Straits"),
      song("s5BJXwNeKsQ", "Learning to Fly", "Tom Petty"),
      song("YF1R0hc5Q2I", "Everywhere", "Fleetwood Mac"),
    ],
  },
  {
    sky: "noon",
    name: "Pool party",
    prompt: "Pool party. Lots of kids, it's hot, nothing explicit.",
    songs: [
      song("YVJijQIualA", "O Sol", "Vitor Kley"),
      song("ru0K8uYEZWw", "Can't Stop the Feeling!", "Justin Timberlake"),
      song("Gs069dndIYk", "September", "Earth, Wind & Fire"),
      song("HNBCVM4KbUM", "Three Little Birds", "Bob Marley & The Wailers"),
      song("pRpeEdMmmQ0", "Waka Waka", "Shakira"),
      song("ZbZSe6N_BXs", "Happy", "Pharrell Williams"),
      song("fCZVL_8D048", "Jerusalema", "Master KG"),
      song("2GZwbKnjRyE", "Mas Que Nada", "Sérgio Mendes"),
    ],
  },
  {
    sky: "morning",
    name: "Slow Sunday",
    prompt: "Slow Sunday breakfast. Soft voices, a window open.",
    songs: [
      song("bEeaS6fuUoA", "Lovely Day", "Bill Withers"),
      song("KQetemT1sWc", "Here Comes the Sun", "The Beatles"),
      song("rjOhZZyn30k", "Put Your Records On", "Corinne Bailey Rae"),
      song("m-v-LGOfaKo", "Banana Pancakes", "Jack Johnson"),
      song("fd02pGJx0s0", "Sunrise", "Norah Jones"),
      song("69RdQFDuYPI", "Is This Love", "Bob Marley & The Wailers"),
      song("Y3ywicffOj4", "Dreams", "Fleetwood Mac"),
    ],
  },
];
