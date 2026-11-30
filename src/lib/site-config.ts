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
    intro: "hey, i'm a student here too.",
    story: [
      "for a long time i used ai the way most of us do: paste the homework question, copy the answer, move on.",
      "then i tried asking it to help me build things instead. weird things. things nobody asked for. and they actually worked.",
      "this whole site — the logo, the animations, the sounds, the sign-up form — i built it with ai. no coding class. in the workshop i'll show you exactly how, live.",
    ],
  },
} as const;

export const weirdIdeas = [
  "an app that rates your cat's vibes",
  "a bot that roasts your playlist",
  "a website that argues with you",
  "a homework excuse generator (for research)",
  "a map of the best benches at school",
  "a translator for what teachers actually mean",
  "a dating app for houseplants",
  "a fake weather report for your mood",
  "a button that does absolutely nothing, beautifully",
  "a leaderboard for who forgot their pe kit",
  "a choose-your-own-adventure about the cafeteria",
  "a chrome extension that turns ads into cats",
  "a podcast hosted by two ai pigeons",
  "a quiz that tells you which stapler you are",
  "a soundboard of your friend's laugh",
  "a tracker for how many times your sibling says 'bro'",
];
