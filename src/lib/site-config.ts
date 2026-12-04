/**
 * Everything you'll want to change lives here.
 * Edit the text, save, push — the site updates.
 */
export const siteConfig = {
  name: "soft launch",
  tagline: "build something weird. ship it for real.",
  description:
    "a workshop for students who want to use ai for more than homework answers. you'll build something absurd, put it on the internet, and get real people to use it. no coding experience needed.",

  /**
   * Your Loom video. Paste the ID from the share link:
   * https://www.loom.com/share/THIS_PART_HERE  ->  loomId: "THIS_PART_HERE"
   * Leave empty to show the "coming soon" screen.
   */
  loomId: "",

  /** Shown on the page. Leave empty to say "date dropping soon". */
  when: "",
  where: "",

  /** Your story. Replace this with your own words. */
  host: {
    intro: "hey, i'm zayan. i'm a student too.",
    story: [
      "i'm 14. for a long time i used ai the way most of us do: paste the homework question, copy the answer, move on.",
      "then i tried asking it to help me build things instead. weird things. things nobody asked for. and they actually worked.",
      "this whole site (the logo, the animations, the sounds, the sign-up form) i built with ai. no coding class. in the workshop i'll show you exactly how, live.",
    ],
  },
} as const;

export const weirdIdeas = [
  "an app that rates your cat's vibes",
  "a bot that roasts your playlist",
  "a website that argues with you",
  "a quiz that tells you which snack you are",
  "a map of the best benches at school",
  "a translator for what teachers actually mean",
  "a dating app for houseplants",
  "a fake weather report for your mood",
  "a button that does absolutely nothing, beautifully",
  "a leaderboard for who forgot their pe kit",
  "a story game where you escape the cafeteria",
  "a website that turns your name into a superhero name",
  "a page where two ai pigeons argue about everything",
  "a quiz that tells you which stapler you are",
  "a soundboard of your friend's laugh",
  "a counter for how many times your sibling says 'bro'",
];

/** Videos worth watching before (or after) the workshop. */
export const resources = [
  {
    title: "watch us build an app with ai in 60m",
    by: "farzatv",
    why: "a full app built live, start to finish. the best first watch.",
    url: "https://www.youtube.com/live/WxbAf0MI8z4",
    thumb: "/resources/WxbAf0MI8z4.jpg",
  },
  {
    title: "s5 kick off",
    by: "buildspace",
    why: "buildspace's season 5 kickoff stream. a big push to just start.",
    url: "https://www.youtube.com/live/5lE2iKsscAU",
    thumb: "/resources/5lE2iKsscAU.jpg",
  },
  {
    title: "lecture #1: ideas",
    by: "buildspace",
    why: "how to find an idea you actually care about.",
    url: "https://www.youtube.com/live/SmSBN5rIOe4",
    thumb: "/resources/SmSBN5rIOe4.jpg",
  },
];

/** Contact details shown in the "about" section. */
export const contact = {
  workshop: {
    email: "soft.launch.org@gmail.com",
    instagram: "softwlaunch",
  },
  founder: {
    name: "zayan",
    instagram: "buildwithzayan",
    email: "muhammed.zayan.faiz@gmail.com",
  },
};

/** Words that replace the struck-out "weird" at the end of the page. */
export const endingWords = ["fun", "cool", "stupid", "useful", "yours"];
