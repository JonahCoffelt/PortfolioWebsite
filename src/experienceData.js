export const experienceData = [
  // link.icon: github | youtube | linkedin | website | itch | steam | twitter | email | link
  {
    slug: "tagd",
    title: "TADG Vice President",
    date: "2025 - Present",
    image: "/tagd-wide.png",
    images: ["/tagd-audience.jpg", "/tagd-me.jpg"],
    tags: ["LinkedIn", "Python", "Game Dev"],
    links: [
      { label: "Website", href: "https://www.tagd.club/", icon: "website" },
    ],
    summary: "Coordinate weekly meetings and industry events.",
    description:
      "The Texas A&M Game Developers (TAGD) is a student club focused on game development, design, and industry. TAGD offers weekly meetings which teach game development concepts and skills with a fun activity. Each week is a unique experience, from game mechanic shark tank, to sound design scavenger hunts, and even elaborate story-based investigation games. TAGD also offers industry speaker events and workshops to dive deeper into specific topics. TAGD’s headline event is the TAGD game jam, in which members work with a team to create a game throughout the semester. Teams present their progress on the games to the club at meetings, and at the end of the semester industry professionals judge the games and give awards. \n\nI serve as the Vice President of TAGD. My role is to coordinate with industry professionals to speak at club events and judge competitions, while assisting the president in planning and running weekly club meetings. Most of my time is spent designing activities for the weekly meeting and programming any software required. For meetings I have programmed an AI “Judge Judy”, web apps for phone controls allowing members to play games on the screen (similar to DougDoug’s Twitch Plays), and voting systems. \n\nI also compete in the TAGD game jam each semester. Of the five games I have made for these competitions, all have received an award, namely Best in Programming four times and Best in Design once.",
  },
  {
    slug: "istar",
    title: "AI Researcher @ iSTAR",
    date: "2024 - Present",
    image: "/istar-wide.png",
    images: ["/istargroup.jpg", "/istar-dark.png"],
    tags: ["Python", "AI Agents", "Research"],
    links: [
      { label: "Website", href: "https://www.istar.dev/", icon: "website" },
    ],
    summary: "Research focused on human-AI interaction in agentic workflows.",
    description:
      "I am currently a researcher at iSTAR labs. iSTAR is a Texas A&M lab that focuses on resilient systems, cybersecurity, and artificial intelligence. My work has been mostly focused on the development and deployment of agentic AI in human-AI systems. I developed a framework for handling interactions between interactions between human and AI agents. The underlying architecture and exposed interface of the framework is inspired by the structure of MCP and Google's A2A. The main contribution of this framework is its ability to facilitate interactions and resolve conflicts between many agents in real time. We demonstrate the results of this framework in an image classification case study in which two agents must cooperate to classify a single image. Experimentation has shown that our framework leads to better overall results than either agent can achieve on their own. We plan to continue this research to get further results and even broader application.",
  },

];

export function getExperienceBySlug(slug) {
  return experienceData.find((experience) => experience.slug === slug);
}
