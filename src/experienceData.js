export const experienceData = [
  // link.icon: github | youtube | linkedin | website | itch | steam | twitter | email | link
  {
    slug: "tagd",
    title: "TADG Vice President",
    date: "2025 - Present",
    image: "/tagd-wide.png",
    images: ["/tagd-audience.jpg", "/tagd-me.jpg"],
    tags: ["Leadership", "Python", "Game Dev"],
    links: [
      { label: "Website", href: "https://www.tagd.club/", icon: "website" },
    ],
    summary: "Coordinate weekly meetings and industry events.",
    description:
      "The Texas A&M Game Developers (TAGD) is a student club focused on game development, design, and industry. TAGD offers weekly meetings which teach game development concepts and skills with a fun activity. Each week is a unique experience, from game mechanic shark tank, to sound design scavenger hunts, and even elaborate story-based investigation games. TAGD also offers industry speaker events and workshops to dive deeper into specific topics. TAGD’s headline event is the TAGD game jam, in which members work with a team to create a game throughout the semester. Teams present their progress on the games to the club at meetings, and at the end of the semester industry professionals judge the games and give awards. \n\nI serve as the Vice President of TAGD. My role is to coordinate with industry professionals to speak at club events and judge competitions, while assisting the president in planning and running weekly club meetings. Most of my time is spent designing activities for the weekly meeting and programming any software required. For meetings I have programmed an AI “Judge Judy”, web apps for phone controls allowing members to play games on the screen (similar to DougDoug’s Twitch Plays), and voting systems. \n\nI also compete in the TAGD game jam each semester. Of the five games I have made for these competitions, all have received an award, namely Best in Programming four times and Best in Design once.",
  },
  {
    slug: "eh-edge",
    title: "EH Edge",
    date: "2023 - Present",
    image: "/edge1.png",
    images: ["/edge2.png", "/edge5.png", "/edge4.png", "/edge3.png", "/edge6.png"],
    tags: ["Leadership", "Global Development"],
    links: [
      { label: "Website", href: "https://engineering.tamu.edu/academics/eh/eh-edge.html", icon: "website" },
    ],
    summary: "Program for developing the next global engineers.",
    description:
      "EH EDGE is a Texas A&M honors organization designed to develop the next generation of leaders in global engineering. The program focuses on developing key competencies, such as communication, drive for success, teamwork, self-awareness, critical thinking, and global mindset. The organization meets weekly to develop our skills in the classroom, while providing events and field trips to apply our learning in the real world. After three years of participation, the cohort spends 2 weeks abroad to put our learning into practice by working on an engineering project with students from the host country. \n\nMy cohort did our trip abroad in Brazil, visiting Sao Paulo and Rio. Brazil is a beautiful country with a rich cultural and historical background. We experienced many exciting adventures, from stunning landmarks and architecture, to paradise-like beaches, and even capoeira fighting. Our project with the Brazilian students was focused on business strategies for a local Brazilian furniture company focused on the B2B market. Working with the Brazilian students was a wonderful experience, and it taught me a lot about working in a global setting. \n\nThough much of the coursework for EH EDGE was focused on developing the competencies to function in a global setting, I don’t think I could have ever been fully prepared; it's something you have to learn by doing. But what surprised me the most was just how similar the American and Brazilian students were. Though we spent a lot of time making sure we would be able to work well together, at the end of the day, there are more things that bring us together than separate us. My biggest takeaway is that people all over want the same thing, to have meaningful relationships, to support others, and to live a happy and fulfilling life.",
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
  {
    slug: "av-tech",
    title: "Audio/Visual Technician",
    date: "2022 - Present",
    image: "/twmc-wide.png",
    images: ["/twmc-trad2.webp", "/twmc-trad.jpg"],
    tags: ["Audio", "Lighting", "Event Production"],
    links: [
      { label: "Website", href: "https://thewoodlandsmethodist.org/", icon: "website" },
    ],
    summary: "Audio/Visual Technician for Woodlands Methodist Church.",
    description:
      "I am an audio and visual technician for Woodlands Methodist Church. My main focus is running audio for the traditional chapel services on a Allen&Heath Q24 sound board, and lights for the traditional sanctuary service on a GrandMA3 lighting console. In the chapel services I set up all audio equipment for the weekly offertory, which ranges from choirs to 4 piece bands. For this service, I mix the stream audio in addition to the house. In the sanctuary I am responsible for programming the lighting scenes for the service as needed. ",
  },
];

export function getExperienceBySlug(slug) {
  return experienceData.find((experience) => experience.slug === slug);
}
