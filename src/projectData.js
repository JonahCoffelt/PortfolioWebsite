export const projectData = [
  // link.icon: github | youtube | linkedin | website | itch | steam | twitter | email | link
  {
    slug: "basilisk-engine",
    title: "Basilisk Engine",
    date: "2024-Present",
    image: "/basilisk-wide.png",
    images: ["/crumple-quest2.png", "/selva3.png", "/dicey1.png", "/kuwahara.png", "/independance2.png", "/oldnology1.png", "/emulsion3.png", "/on-the-house1.png", "/basilisk2.png"],
    // video: "/basilisk.mp4",
    tags: ["C++", "OpenGL", "GLSL"],
    links: [
      { label: "GitHub", href: "https://github.com/BasiliskGroup/BasiliskEngine", icon: "github" },
      { label: "pypi", href: "https://pypi.org/project/basilisk-engine/0.1.19/", icon: "link" }
    ],
    summary: "A game engine built entirely for Python.",
    description:
      "Basilisk is a 2D and 3D engine package for Python that can create video games, visualizations, and simulations from the comfort and ease of Python. Basilisk is designed for quick and effortless development, providing a powerful backend engine that supports larger-scale projects without requiring extensive setup. The engine automatically handles all graphics and physics, making it easy to get projects running, with the option to inject your own custom functionality if desired for more advanced control. All the images in the carousel above are of games or demos made with Basilisk.\n\nBasilisk was originally programmed entirely in Python in 2024, taking advantage of ModernGL for GPU-accelerated rendering. This rudimentary prototype served as a proof of concept for a python-based game engine. In 2025, we rewrote Basilisk in C++ with OpenGL to allow for greater control over system resources, improved optimization, and faster physics calculations, making the engine more capable for demanding projects. Now, I am looking into porting to Vulkan, primarily to access modern graphics programming features in MacOS via MoltenVK. \n\nThe engine is programmed entirely by myself and Isaac Lagoy. I am primarily responsible for the graphics programming aspect of the engine. I have implemented highly optimized batched rendering, capable of handling millions of objects efficiently. I also designed a physically based rendering system based on Disne's BSDF, as outlined in 2012 by Brent Burley, which allows materials and lighting to interact realistically.",
  },
  {
    slug: "minecraft-python-edition",
    title: "Minecraft Python Edition",
    date: "2024",
    image: "/minecraft1.png",
    images: ["/minecraft1.png", "/minecraft2.png", "/minecraft3.png", "/minecraft4.png", "/minecraft5.png"],
    tags: ["Python", "Pygame", "ModernGL"],
    links: [
      { label: "GitHub", href: "https://github.com/JonahCoffelt/MinecraftPythonEdition", icon: "github" },
    ],
    summary: "A Minecraft clone programmed entirely in Python and GLSL using ModernGL.",
    description:
      "Minecraft Python Edition is a Minecraft clone programmed entirely in Python and GLSL using ModernGL. It includes a simplex-based world generation system with biomes, caves, trees, and ores, as well as the Minecraft inventory and crafting system, complete with a crafting table and furnace. The game also uses a simple flood-fill lighting system with ambient occlusion, which adds to the visual depth and overall feel of the game. \n\nMuch of the development was focused on optimizing the chunk meshing system and the flood-fill lighting. The chunk meshing system needed to account for optimal rendering, culling faces that are never visible, and the limitations of realtime remeshing in Python. The lighting system was optimized to only update areas affected by player actions, reducing the time spent computing lighting across the world. \n\nThis project is more of a tech demo than a full fledged game. My goal in making this was to prove that Python could be used for advanced rendering and gameplay, as long as the developer is willing to focus on optimization and efficiency.",
  },
  {
    slug: "cpu-design",
    title: "CPU Design",
    date: "2025",
    image: "/cpu1.png",
    images: ["/cpu1.png", "/cpu2.png"],
    tags: ["CPU Architecture", "Logisim", "Y86"],
    links: [

    ],
    summary: "A 64-bit CPU designed in Logisim that implements a Y86 architecture.",
    description:
      "A 64-bit CPU designed in Logisim that implements a Y86 architecture. Y86 is a simple RISC CPU instruction set based on X86. This simple architecture allowed for a smaller CPU design suitable for learning. I programmed several functions in C, such as arithmetic operations, memory management, and matrix multiplication, and compiled them to Y86 to test the correctness of the CPU design. I contributed primarily to the instruction memory, the register files, and memory read/write components. I also implemented high-level component orchestration and timing for executing each instruction. \n\nThe instruction memory stores the currently executed program in memory, allowing access to the next instruction with the program counter. In a real system, this would be dynamically loaded by the OS, but for our case we manually loaded the program into memory. \n\nThe register files allow for fast storage and access of small pieces of data, known as words. The CPU has a total of 16 registers, which allow the CPU to read and write data for elementary operations, the program counter, and memory addresses. My design used decoded/multiplexed read and write ports, allowing for easy use in the CPU design. \n\nThe memory component is similar to the register files, allowing the CPU to store and access words, but much larger and slightly slower. This is necessary because programs often need to keep track of much more data than can be stored in the registers. My design uses a simple read/write port which writes or reads data at a given address. \n\nThough the CPU is simple when it comes to modern processors, it was massively helpful in helping me learn and understand computer architecture. Many of the concepts may seem abstract, but having this knowledge allows me to be a better, more aware programmer.",
  },
];

export function getProjectBySlug(slug) {
  return projectData.find((project) => project.slug === slug);
}
