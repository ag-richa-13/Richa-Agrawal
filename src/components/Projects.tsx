import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaPlay,
  FaGamepad,
  FaGlobe,
} from "react-icons/fa";

// Import generated images
import arenaShooterImg from "@/assets/arena-shooter.jpg";
import cardBattleImg from "@/assets/card-battle.jpg";
import powerLudoImg from "@/assets/power-ludo.jpg";
import crashAstralImg from "@/assets/crash-astral.jpg";
import ticTacToeImg from "@/assets/tic-tac-toe.jpg";
import taskPilotImg from "@/assets/taskpilot.jpg";
import checkmate64Logo from "@/assets/Checkmate-64.png";
import VRLogo from "@/assets/vr.png";

const projects = [
  {
    title: "VR Balloon Pop",
    type: "Game",
    description:
      "An interactive 3D VR-inspired balloon-popping game featuring aim-based shooting, dynamic balloon spawning, randomized colors, score-based mechanics, and timed gameplay. Supports keyboard and mouse controls for desktop interaction.",
    tech: [
      "Unity",
      "C#",
      "3D Game Development",
      "VR",
      "Raycasting",
      "Game Architecture",
    ],
    image: VRLogo,
    demo: null,
    github: "https://github.com/ag-richa-13/VRBalloonPop",
    featured: true,
  },
  {
    title: "Checkmate 64",
    type: "Game",
    description:
      "A full-featured chess game built in Unity with complete rule enforcement including check, checkmate, stalemate, castling, en passant, pawn promotion, timers, draw/resign flow, and polished UI/UX. Currently under active development.",
    tech: [
      "Unity",
      "C#",
      "Chess Engine Logic",
      "UI/UX",
      "Game Architecture",
      "Android",
    ],
    image: checkmate64Logo,
    demo: null,
    github: "https://github.com/ag-richa-13/Checkmate-64",
    featured: true,
    status: "WIP",
  },
  {
    title: "Tic Tac Toe",
    type: "Game",
    description:
      "A multiplayer Tic Tac Toe game featuring AI-based solo play, offline multiplayer, and online multiplayer using Photon Unity Networking 2.",
    tech: ["Unity", "C#", "PUN2", "Multiplayer"],
    image: ticTacToeImg,
    demo: "https://drive.google.com/drive/u/0/folders/1gdkefYC7llVIvUz2a_8KDFyGTD1pew3Q",
    github: "https://github.com/ag-richa-13/Tic-Tac-Toe",
    featured: false,
  },
  {
    title: "Crash Astral",
    type: "Game",
    description:
      "An Aviator-inspired multiplayer game with real-time prediction mechanics and an intuitive user interface for high player retention.",
    tech: ["Unity", "C#", "Multiplayer", "UI/UX"],
    image: crashAstralImg,
    demo: "https://drive.google.com/drive/u/0/folders/1Psdk2AtcdGUVEwWsiFV8M_hDbC-wA8py",
    github: "https://github.com/agricha-635/Crash-Astral",
    featured: false,
  },
  {
    title: "Power Ludo",
    type: "Game",
    description:
      "A high-performance Ludo game built with Unity and C#, focusing on responsive UI/UX and seamless in-app updates.",
    tech: ["Unity", "C#", "Android Library", "UI/UX"],
    image: powerLudoImg,
    demo: "https://play.google.com/store/apps/details?id=com.power.ludo.online.board.game",
    github: null,
    featured: true,
  },
  {
    title: "User Registration System",
    type: "Web",
    description:
      "A robust user registration page with secure authentication mechanisms and responsive design.",
    tech: ["Node.js", "MySQL", "HTML", "CSS"],
    image: taskPilotImg,
    demo: null,
    github: "https://github.com/ag-richa-13/user-registration-page",
    featured: false,
  },
  {
    title: "CineCraze Watchlist",
    type: "Web",
    description:
      "A dynamic feature enabling users to manage and personalize movie and drama watchlists with intuitive UI.",
    tech: ["Node.js", "MySQL", "HTML", "CSS", "JavaScript"],
    image: taskPilotImg,
    demo: null,
    github: "http://github.com/ag-richa-13/CineCraze",
    featured: false,
  },
  {
    title: "Client Portfolio",
    type: "Web",
    description:
      "A professional portfolio website showcasing the work and achievements.",
    tech: ["React", "TypeScript", "CSS", "JavaScript", "HTML"],
    image: taskPilotImg,
    demo: "https://kartik-pm.netlify.app/",
    github: null,
    featured: false,
  },
  {
    title: "Startup Website",
    type: "Web",
    description:
      "A modern and responsive website designed for a startup, featuring a sleek design and user-friendly interface.",
    tech: ["React", "Node.js", "CSS", "JavaScript", "TypeScript", "HTML"],
    image: taskPilotImg,
    demo: "https://wolferra.io/",
    github: null,
    featured: false,
  },
  {
    title: "Senior Product Manager Portfolio",
    type: "Web",
    description:
      "A sleek and professional portfolio website designed for a Senior Product Manager to showcase projects, achievements, and leadership experience.",
    tech: ["React", "TypeScript", "CSS", "JavaScript", "HTML"],
    image: taskPilotImg,
    demo: "https://shubham-malhotra.netlify.app/",
    github: null,
    featured: false,
  },
  {
    title: "Live Session Stream",
    type: "Web",
    description:
      "A full-stack live session application with persistent sessions, shareable URLs, and an interactive video player, enabling presenters and participants to join seamlessly.",
    tech: [
      "React",
      "Vite",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "HTML5 Video",
      "REST APIs",
    ],
    image: taskPilotImg,
    demo: "https://live-session-bdeo.onrender.com/",
    github: "https://github.com/ag-richa-13/live-session",
    featured: false,
  },
  {
    title: "TaskPilot – Task Management System",
    type: "Web",
    description:
      "A secure full-stack task management platform with JWT authentication, role-based access control, and fully validated REST APIs. Features a responsive dashboard for seamless task CRUD operations and secure session handling.",
    tech: [
      "Node.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "React",
      "RBAC",
      "REST APIs",
    ],
    image: taskPilotImg,
    demo: null,
    github: "https://github.com/ag-richa-13/Task-Manager",
    featured: false,
  },
  {
    title: "GLOBAL TREND – NewsAPI Integration",
    type: "Web",
    description:
      "A full-stack API integration project built as part of the GLOBAL TREND Internship. It integrates multiple NewsAPI endpoints with local caching, filtering, pagination, and a responsive Bootstrap-based UI, demonstrating robust backend architecture and error handling.",
    tech: [
      "Node.js",
      "TypeScript",
      "Express",
      "NewsAPI",
      "REST APIs",
      "Bootstrap",
      "Local JSON Caching",
    ],
    image: taskPilotImg,
    demo: null,
    github: "https://github.com/ag-richa-13/newsapi-integration",
    featured: false,
  },
  {
    title: "Turn-Based Multiplayer Card Battle",
    type: "Game",
    description:
      "A 1v1 online turn-based card battle game with synchronized game state, structured turn cycles, timers, and an extensible card system. Built using an event-driven architecture with clean separation of gameplay logic, UI, and networking.",
    tech: [
      "Unity",
      "C#",
      "Mirror Networking",
      "JSON",
      "Event-Driven Architecture",
      "Android Build",
    ],
    image: cardBattleImg,
    demo: null,
    github: "https://github.com/ag-richa-13/Turn-Based-Card",
    featured: true,
  },
  {
    title: "Multiplayer Arena Shooter",
    type: "Game",
    description:
      "A real-time 1v1 multiplayer arena shooter featuring quick matchmaking, automatic room creation, and synchronized player movement and health. Optimized for mobile using object pooling, reduced network sync, and runtime asset loading.",
    tech: [
      "Unity",
      "C#",
      "Photon PUN",
      "Unity Addressables",
      "Asset Bundles",
      "Android",
    ],
    image: arenaShooterImg,
    demo: null,
    github: "https://github.com/ag-richa-13/Gape_Task",
    featured: true,
  },
];

const filterOptions = ["All", "Game", "Web"];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.type === filter);

  return (
    <section id="projects" className="section-container relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background" />

      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotateZ: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-10 h-10 flex items-center justify-center"
            >
              <FaGamepad className="w-8 h-8 text-primary" />
            </motion.div>
            <h2 className="section-title mb-0">
              <span className="gradient-text">FEATURED PROJECTS</span>
            </h2>
          </div>
          <p className="section-subtitle mx-auto">
            Games and applications I've crafted with passion
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12"
        >
          {filterOptions.map((option) => (
            <Button
              key={option}
              variant={filter === option ? "neon" : "outline"}
              size="lg"
              onClick={() => setFilter(option)}
              className="min-w-24"
            >
              {option === "Game" && <FaGamepad className="w-4 h-4 mr-2" />}
              {option === "Web" && <FaGlobe className="w-4 h-4 mr-2" />}
              {option}
            </Button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className={`group relative ${
                project.featured ? "md:col-span-1" : ""
              }`}
            >
              <div className="glass rounded-2xl overflow-hidden hover:neon-border transition-all duration-500 h-full flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                  {/* Type badge */}
                  <div
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-mono font-bold ${
                      project.type === "Game"
                        ? "bg-primary/80 text-foreground"
                        : "bg-ocean/80 text-foreground"
                    }`}
                  >
                    {project.type === "Game" ? "🎮" : "🌐"} {project.type}
                  </div>

                  {project.status === "WIP" && (
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-mono font-bold bg-yellow-500/90 text-black">
                      🚧 In Progress
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.demo && (
                      <Button
                        variant="fire"
                        size="icon"
                        asChild
                        className="rounded-full"
                      >
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaPlay className="w-5 h-5" />
                        </a>
                      </Button>
                    )}
                    {project.github && (
                      <Button
                        variant="ocean"
                        size="icon"
                        asChild
                        className="rounded-full"
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaGithub className="w-5 h-5" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs font-mono bg-secondary rounded text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    {project.demo && (
                      <Button
                        variant="fire"
                        size="sm"
                        asChild
                        className="flex-1"
                      >
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaPlay className="w-4 h-4 mr-2" />
                          Demo
                        </a>
                      </Button>
                    )}
                    {project.github && (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="flex-1"
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaGithub className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
