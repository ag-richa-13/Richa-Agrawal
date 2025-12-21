import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  FaCode,
  FaGamepad,
  FaDatabase,
  FaWrench,
  FaMicrochip,
  FaNetworkWired,
  FaStar,
  FaUnity,
  FaReact,
  FaNodeJs,
  FaJsSquare,
  FaGitAlt,
  FaFigma,
} from "react-icons/fa";
import { SiTypescript, SiMongodb, SiExpress, SiPhoton } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

import { IconType } from "react-icons";

const skillCategories = [
  {
    title: "Game Development",
    icon: FaGamepad,
    color: "primary",
    skills: ["Unity", "C#", "Game Mechanics", "UI/UX Design"],
  },
  {
    title: "Multiplayer & Networking",
    icon: FaNetworkWired,
    color: "ocean",
    skills: [
      "Mirror Networking",
      "PUN2 / Photon",
      "Real-time Systems",
      "Addressables",
    ],
  },
  {
    title: "Programming",
    icon: FaCode,
    color: "accent",
    skills: ["C++", "JavaScript", "TypeScript", "HTML/CSS"],
  },
  {
    title: "Web Development",
    icon: FaMicrochip,
    color: "primary",
    skills: ["React.js", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Databases",
    icon: FaDatabase,
    color: "ocean",
    skills: ["MySQL", "MongoDB", "Prisma ORM"],
  },
  {
    title: "Tools & Platforms",
    icon: FaWrench,
    color: "accent",
    skills: ["Git / GitHub", "VS Code", "Android Studio", "Figma"],
  },
];

const allTechStack: { name: string; icon: IconType }[] = [
  { name: "Unity", icon: FaUnity },
  { name: "C#", icon: TbBrandCSharp },
  { name: "React", icon: FaReact },
  { name: "Node.js", icon: FaNodeJs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Photon", icon: SiPhoton },
  { name: "MongoDB", icon: SiMongodb },
  { name: "JavaScript", icon: FaJsSquare },
  { name: "Express", icon: SiExpress },
  { name: "Git", icon: FaGitAlt },
  { name: "Figma", icon: FaFigma },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  const getGradientClass = (color: string) => {
    switch (color) {
      case "primary":
        return "from-primary via-primary-glow to-primary";
      case "ocean":
        return "from-ocean via-primary to-ocean";
      case "accent":
        return "from-accent via-accent-glow to-accent";
      default:
        return "from-primary via-primary-glow to-primary";
    }
  };

  const getBorderColor = (color: string) => {
    switch (color) {
      case "primary":
        return "border-primary/30 hover:border-primary";
      case "ocean":
        return "border-ocean/30 hover:border-ocean";
      case "accent":
        return "border-accent/30 hover:border-accent";
      default:
        return "border-primary/30 hover:border-primary";
    }
  };

  const getGlowColor = (color: string) => {
    switch (color) {
      case "primary":
        return "group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)]";
      case "ocean":
        return "group-hover:shadow-[0_0_30px_hsl(var(--ocean)/0.3)]";
      case "accent":
        return "group-hover:shadow-[0_0_30px_hsl(var(--accent)/0.3)]";
      default:
        return "group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)]";
    }
  };

  return (
    <section id="skills" className="section-container relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary)/0.3) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Floating orbs */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-primary/10 to-ocean/10 rounded-full blur-[80px]"
      />
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 0.8, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-[100px]"
      />

      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6"
          >
            <FaStar className="w-4 h-4 text-primary" />
            <span className="text-sm font-mono text-primary">Tech Arsenal</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <p className="section-subtitle mx-auto max-w-2xl">
            A curated collection of technologies and tools I use to build
            exceptional digital experiences
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30, rotateX: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setActiveCategory(index)}
              onMouseLeave={() => setActiveCategory(null)}
              className={`group relative rounded-2xl border-2 ${getBorderColor(
                category.color
              )} 
                bg-background/50 backdrop-blur-xl transition-all duration-500 overflow-hidden
                ${getGlowColor(category.color)}`}
            >
              {/* Gradient overlay on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${getGradientClass(
                  category.color
                )} 
                opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />

              {/* Animated border gradient */}
              <motion.div
                className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                style={{
                  background: `linear-gradient(90deg, transparent, hsl(var(--${category.color})/0.1), transparent)`,
                }}
                animate={
                  activeCategory === index
                    ? {
                        backgroundPosition: ["200% 0", "-200% 0"],
                      }
                    : {}
                }
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative p-6">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${getGradientClass(
                      category.color
                    )} 
                      p-[1px] flex items-center justify-center`}
                  >
                    <div className="w-full h-full rounded-xl bg-background flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-foreground" />
                    </div>
                  </motion.div>
                  <h3 className="font-display font-bold text-lg text-foreground">
                    {category.title}
                  </h3>
                </div>

                {/* Skills as tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        duration: 0.3,
                        delay: 0.3 + index * 0.1 + skillIndex * 0.05,
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className={`px-3 py-1.5 rounded-lg text-sm font-mono
                        bg-secondary/50 border border-border/50
                        hover:border-${category.color}/50 hover:bg-secondary
                        transition-all duration-300 cursor-default`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* Decorative corner accent */}
                <div
                  className={`absolute top-0 right-0 w-20 h-20 
                  bg-gradient-to-bl ${getGradientClass(
                    category.color
                  )} opacity-5 
                  rounded-bl-[100px] group-hover:opacity-10 transition-opacity duration-500`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20"
        >
          <div className="relative overflow-hidden py-8">
            {/* Gradient masks */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

            {/* Scrolling container */}
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex gap-6 whitespace-nowrap"
            >
              {[...allTechStack, ...allTechStack].map(
                ({ name, icon: Icon }, i) => (
                  <div
                    key={`${name}-${i}`}
                    className="flex items-center gap-3 px-6 py-3 rounded-full glass border border-border/30
                    hover:border-primary/50 hover:scale-105 transition-all duration-300 cursor-default"
                  >
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="font-mono text-sm text-foreground">
                      {name}
                    </span>
                  </div>
                )
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
