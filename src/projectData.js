export const projectData = [
  // link.icon: github | youtube | linkedin | website | itch | steam | twitter | email | link
  {
    slug: "basilisk-engine",
    title: "Basilisk Engine",
    date: "2024",
    image: "/basilisk2.png",
    images: ["/basilisk2.png", "/basilisk4.png"],
    // video: "/basilisk.mp4",
    tags: ["C++", "OpenGL", "GLSL"],
    links: [
      { label: "GitHub", href: "https://github.com/JonahCoffelt", icon: "github" },
    ],
    summary: "A short description of what this project does and what you used to build it.",
    description:
      "Basilisk Engine is a custom real-time renderer and game engine written in C++. It focuses on the graphics pipeline, from mesh loading and scene management through to shader-driven lighting.\n\nI built it to learn how modern graphics APIs fit together and to have a sandbox for experimenting with rendering techniques. The engine uses OpenGL and GLSL for drawing, with a workflow aimed at interactive worlds rather than offline frames.\n\nThis page is a starting point — swap in a longer writeup, more screenshots, and the real repository link when you are ready.",
  },
  {
    slug: "minecraft-python-edition",
    title: "Minecraft Python Edition",
    date: "2023",
    image: "/minecraft3.png",
    images: ["/minecraft3.png", "/minecraft2.png"],
    tags: ["Python", "Pygame", "ModernGL"],
    links: [
      { label: "GitHub", href: "https://github.com/JonahCoffelt", icon: "github" },
    ],
    summary: "A short description of what this project does and what you used to build it.",
    description:
      "Minecraft Python Edition is a voxel sandbox inspired by Minecraft, implemented in Python. It generates a block world you can explore, with rendering handled through Pygame and ModernGL.\n\nThe project was a way to work through chunking, camera controls, and efficient drawing of large numbers of cubes without leaving a language I already knew well.\n\nReplace this copy with how the world is generated, what you would do next, and a link to the actual repo.",
  },
];

export function getProjectBySlug(slug) {
  return projectData.find((project) => project.slug === slug);
}
