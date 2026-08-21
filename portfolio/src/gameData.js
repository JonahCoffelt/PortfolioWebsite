export const gameData = [
  // link.icon: github | youtube | linkedin | website | itch | steam | twitter | email | link
  {
    slug: "crumple-quest",
    title: "Crumple Quest",
    date: "2026",
    image: "/minecraft2.png",
    images: ["/minecraft2.png", "/minecraft3.png"],
    tags: ["C++", "OpenGL"],
    links: [
      { label: "Itch", href: "https://itch.io", icon: "itch" },
      { label: "GitHub", href: "https://github.com/JonahCoffelt", icon: "github" },
    ],
    summary: "A short description of what this game is and what you used to build it.",
    description:
      "Game One is a placeholder entry for a playable project. Swap in the real title, screenshots, and a short writeup of the gameplay and tools you used.\n\nAdd an itch, Steam, or GitHub link when you are ready to share a build.",
  },
  {
    slug: "emulsion",
    title: "Emulsion",
    date: "2025",
    image: "/basilisk4.png",
    images: ["/basilisk4.png", "/basilisk2.png"],
    tags: ["Unity", "C#"],
    links: [
      { label: "GitHub", href: "https://github.com/JonahCoffelt", icon: "github" },
    ],
    summary: "A short description of what this game is and what you used to build it.",
    description:
      "Game Two is a second placeholder so the Games section has the same alternating-card layout as Projects.\n\nReplace this copy with how the game plays, what you would do next, and links to a demo or source.",
  },
];

export function getGameBySlug(slug) {
  return gameData.find((game) => game.slug === slug);
}
