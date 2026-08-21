export const experienceData = [
  // link.icon: github | youtube | linkedin | website | itch | steam | twitter | email | link
  {
    slug: "research-assistant",
    title: "Research Assistant",
    date: "2025 - Present",
    image: "/basilisk2.png",
    images: ["/basilisk2.png", "/basilisk4.png"],
    tags: ["Python", "PyTorch", "Research"],
    links: [
      { label: "Website", href: "https://tamu.edu", icon: "website" },
    ],
    summary: "A short description of the role and what you worked on.",
    description:
      "Placeholder entry for a research position. Describe the lab, the problem you worked on, and the tools you used day to day.\n\nCall out a concrete result or two: a system you built, a paper you contributed to, or a technique you learned.\n\nReplace this copy and the images with the real details.",
  },
  {
    slug: "software-intern",
    title: "Software Engineering Intern",
    date: "Summer 2025",
    image: "/minecraft3.png",
    images: ["/minecraft3.png", "/minecraft2.png"],
    tags: ["TypeScript", "React", "Node"],
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/jonah-coffelt-110131296", icon: "linkedin" },
    ],
    summary: "A short description of the role and what you worked on.",
    description:
      "Placeholder entry for an internship. Describe the team, what you shipped, and how it was used.\n\nMention the stack and anything you owned end to end.\n\nReplace this copy with the real experience when you are ready.",
  },
  
];

export function getExperienceBySlug(slug) {
  return experienceData.find((experience) => experience.slug === slug);
}
