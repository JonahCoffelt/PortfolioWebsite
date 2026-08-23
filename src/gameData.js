export const gameData = [
  // link.icon: github | youtube | linkedin | website | itch | steam | twitter | email | link
  {
    slug: "crumple-quest",
    title: "Crumple Quest",
    date: "2026",
    image: "/crumple-quest1.png",
    images: ["/crumple-quest1.png"],
    video: "https://www.youtube.com/watch?v=jV88AL2RO2w",
    tags: ["Basilisk", "C++", "OpenGL"],
    links: [
      { label: "Itch", href: "https://edenk818.itch.io/crumplequest", icon: "itch" },
      { label: "GitHub", href: "https://github.com/BasiliskGroup/CrumpleQuest", icon: "github" },
    ],
    summary: "A 2D action roguelike with a foldable world.",
    description:
      "Crumple Quest is a 2D action roguelike created for the TAGD game jam. Fight through paper dungeons by folding the world itself to attack your enemies on the page. But watch out, the hands from the real world will try to stop you from beating the final page. This game features two weapons, six enemies, and a boss fight. \n\nCrumple Quest's main innovation is the folding mechanic, which allows players to fold the level itself. This mechanic is used for level progression and combat, creating a unique gameplay experience. The boss fight against the hand, inspired by super smash bros, is a thrilling battle that extends the gameplay off the page. \n\nThis game was created with Isaac Lagoy, Eden Kim, and Hanna Harmon. My primary responsibility was gameplay programming. This was my first experience working with a full team on a game, and I really enjoyed it. It was amazing to see all of the individual visual, audio, and programming aspects of the game come together for a single experience.",
  },
  {
    slug: "emulsion",
    title: "Emulsion",
    date: "2025",
    image: "/emulsion1.png",
    images: ["/emulsion1.png", "/emulsion2.png"],
    video: "https://www.youtube.com/watch?v=7F3wWIYcwN8",
    tags: ["Basilisk", "Python", "GLSL"],
    links: [
      { label: "Itch", href: "https://jonah-coffelt.itch.io/emulsion", icon: "itch" },
      { label: "GitHub", href: "https://github.com/BasiliskGroup/Emulsion", icon: "github" },
    ],
    summary: "A first-person shooter created in 48 hours, earning 2nd place at Chillennium.",
    description:
      "Emulsion is a game made in 48 hours for Chillennium, the world's largest in-person student-run game jam, where it earned 2nd place overall. Emulsion is a first-person shooter where bullets reveal a rift to another parallel world, used to navigate levels and defeat enemies. Our main inspirations for this game design were Hue Flowing by DaFluffyPotato and Superhot. \n\nIt was programmed entirely using the Basilisk Engine, proving that my engine could be used to make high-quality games under a time constraint. My main responsibility was writing shader code to handle the ability to view the other world through bullet shots. This required implementing shaders for each world, the bullet path, depth testing, and final image composition. All of these graphical effects work together to create a seamless and immersive final image. \n\nThis was my first in-person game jam, so it was a great experience to learn how to conceptualize, design, and create a prototype in a short amount of time. I competed as a duo with Isaac Lagoy, who is also a developer for Basilisk engine.",
  },
  {
    slug: "independance-day",
    title: "IndepenDance Day",
    date: "2025",
    image: "/independance1.png",
    images: ["/independance1.png", "/independance1.png"],
    video: "https://www.youtube.com/watch?v=e2sP0PeawgA",
    tags: ["Basilisk", "Python", "GLSL"],
    links: [
      { label: "Itch", href: "https://isaaclagoy.itch.io/independance-day", icon: "itch" },
    ],
    summary: "A physics puzzle game about a robot who dreams of becoming a professional dancer.",
    description:
      "John Bitcock, a robot who dreams of becoming a professional dancer, lives in his worst nightmare, an alternate version of America where it's illegal for robots to dance. Determined to make his dream a reality, John sets out on a daring mission to rewrite history. Help John infiltrate the White House, solve physics-based puzzles using his precision cutting laser, and rewrite the Declaration of Independence so robots can dance.",
  },
];

export function getGameBySlug(slug) {
  return gameData.find((game) => game.slug === slug);
}
