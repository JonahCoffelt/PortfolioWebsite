export const projectData = [
  // link.icon: github | youtube | linkedin | website | itch | steam | twitter | email | huggingface | link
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
    summary: "A game engine built for Python.",
    description:
      "Basilisk is a 2D and 3D engine package for Python that can create video games, visualizations, and simulations from the comfort and ease of Python. Basilisk is designed for quick and effortless development, providing a powerful backend engine that supports larger-scale projects without requiring extensive setup. The engine automatically handles all graphics and physics, making it easy to get projects running, with the option to inject your own custom functionality if desired for more advanced control. All the images in the carousel above are of games or demos made with Basilisk.\n\nBasilisk was originally programmed entirely in Python in 2024, taking advantage of ModernGL for GPU-accelerated rendering. This rudimentary prototype served as a proof of concept for a Python-based game engine. In 2025, we rewrote Basilisk in C++ with OpenGL to allow for greater control over system resources, improved optimization, and faster physics calculations, making the engine more capable for demanding projects. Now, I am looking into porting to Vulkan, primarily to access modern graphics programming features in macOS via MoltenVK.\n\nThe engine is programmed entirely by Isaac Lagoy and me. I am primarily responsible for the graphics programming aspect of the engine. I have implemented highly optimized batched rendering, capable of handling millions of objects efficiently. I also designed a physically based rendering system based on Disney's BRDF, as outlined in 2012 by Brent Burley, which allows materials and lighting to interact realistically.",
  },
  {
    slug: "optimizing-compiler",
    title: "Optimizing Compiler",
    date: "2026",
    image: "/compiler1_and_logo.png",
    images: ["/compiler1_and_logo.png", "/compiler2.png", "/compiler3.png", "/compiler4.png"],
    tags: ["Java", "Compilers", "SSA"],
    links: [],
    summary: "An optimizing compiler for RobustaLang that generates DLX machine code.",
    description:
      "An optimizing compiler for RobustaLang built from scratch in Java. This compiler converts source RobustaLang code into optimized DLX machine code. It features type checking, warnings, and a wide range of optimization techniques, including dead code, branch, and function elimination, algebraic simplification, constant folding, common subexpression elimination, copy and constant propagation, function inlining, and redundant load/store elimination. Resulting machine code is often shorter and faster than the provided code, while producing the exact same output.\n\nThis project was built in 6 parts: scanner, parser, type checking, optimization, register allocation, and machine code generation. Additionally, an interpreter was built using the scanner, parser, and type checker, allowing for source code to be either compiled or interpreted. The optimizer uses SSA representation to simplify liveness analysis. The register allocator uses graph coloring to maximize register usage and minimize reads/writes to memory. Visual control flow graphs and in-depth testing were used to ensure sound and efficient conversion of source programs. At this time, source code unfortunately cannot be made public.",
  },
  {
    slug: "wickml",
    title: "WickML",
    date: "2025",
    image: "/wick_logo.png",
    images: ["/wick1.png", "/wick2.png", "/wick3.png", "/wick4.png", "/wick5.png", "/wick6.png"],
    tags: ["Python", "NumPy", "CuPy"],
    links: [
      { label: "GitHub", href: "https://github.com/JonahCoffelt/WickML", icon: "github" },
    ],
    summary: "A lightweight PyTorch-inspired machine learning library built from scratch.",
    description:
      "WickML is a lightweight machine learning library inspired by the design of PyTorch, built from scratch in Python using NumPy. Its intuitive modular network layers allow for simple construction of many deep learning networks, from basic regression models to transformers, and everything in between. Some of the layers include feed forward, 2D convolutional, attention, normalization, flatten, dropout, pool, and tanh, among many others. Additionally, SGD, Adam, and AdamW optimizers are included for efficient training. Computation is parallelized on the GPU using CuPy, drastically decreasing the training and inference time of models.\n\nWickML was built to increase my understanding of machine learning fundamentals. Because of this, many of the layers, optimizers, and techniques have complementary notes to explain the math and design involved. All code is written to be simple and understandable, allowing for ML engineers of all levels to interpret and use the framework. I intentionally did not implement PyTorch-style autograd; instead, all backpropagation is manually derived and coded to ensure no step of the process is black-boxed.",
  },
  {
    slug: "operating-system",
    title: "Operating System",
    date: "2026",
    image: "/OS-logo.png",
    images: ["/OS1.png", "/OS2.png", "/OS3.png"],
    tags: ["C++", "x86 Assembly", "QEMU"],
    links: [
      { label: "GitHub", href: "https://github.com/JonahCoffelt/OperatingSystem", icon: "github" },
    ],
    summary: "A 32-bit x86 operating system kernel built in C++ and x86 assembly.",
    description:
      "A 32-bit x86 operating system kernel built in C++ and x86 assembly and run in the QEMU emulator. Built as a project for my operating systems class. I implemented core kernel subsystems, including physical memory management, paging, virtual memory allocation, kernel threads and scheduling, disk I/O, and a file system.\n\nPhysical memory is managed by a contiguous frame pool, which allocates and frees runs of 4 KB frames and can mark regions such as memory-mapped hardware as off-limits. On top of this, I implemented two-level paging with a page fault handler that allocates frames on demand. A recursive page directory entry lets the kernel edit its own page tables after paging is turned on. Virtual memory pools manage regions of the address space, and the fault handler rejects accesses to unallocated addresses.\n\nKernel threads use hand-written context switching. The scheduler supports both first-in-first-out and round-robin scheduling. The disk driver is non-blocking, so a thread waiting on the disk yields the CPU to other threads instead of busy-waiting. The file system stores files on a simulated IDE disk using inodes, a bitmap of free blocks, and indirect blocks that let a file grow across many disk blocks.\n\nBuilding an operating system from the ground up made concepts like virtual memory, interrupts, and concurrency concrete for me. It gave me a much deeper understanding of what is happening underneath every program I write.",
  },
  {
    slug: "cpu-design",
    title: "CPU Design",
    date: "2025",
    image: "/cpu1.png",
    images: ["/cpu1.png", "/cpu2.png"],
    tags: ["CPU Architecture", "Logisim", "Y86"],
    links: [],
    summary: "A 64-bit CPU designed in Logisim that implements a Y86 architecture.",
    description:
      "A 64-bit CPU designed in Logisim that implements a Y86 architecture. Y86 is a simplified instruction set based on x86. This simple architecture allowed for a smaller CPU design suitable for learning. I programmed several functions in C, such as arithmetic operations, memory management, and matrix multiplication, and compiled them to Y86 to test the correctness of the CPU design. I contributed primarily to the instruction memory, the register file, and memory read/write components. I also implemented high-level component orchestration and timing for executing each instruction.\n\nThe instruction memory stores the currently executed program in memory, allowing access to the next instruction with the program counter. In a real system, this would be dynamically loaded by the OS, but in our case we manually loaded the program into memory.\n\nThe register file allows for fast storage and access of small pieces of data, known as words. The CPU has a total of 16 registers, which allow the CPU to read and write data for elementary operations, the program counter, and memory addresses. My design uses decoded/multiplexed read and write ports, allowing for easy use in the CPU design.\n\nThe memory component is similar to the register file, allowing the CPU to store and access words, but much larger and slightly slower. This is necessary because programs often need to keep track of much more data than can be stored in the registers. My design uses a simple read/write port which writes or reads data at a given address.\n\nThough the CPU is simple compared to modern processors, it was massively helpful in learning and understanding computer architecture. Many of the concepts may seem abstract, but having this knowledge allows me to be a better, more aware programmer.",
  },
];

export function getProjectBySlug(slug) {
  return projectData.find((project) => project.slug === slug);
}
