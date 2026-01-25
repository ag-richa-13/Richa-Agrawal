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
      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <FaStar className="w-4 h-4 text-primary" />
            <span className="text-sm font-mono text-primary">Tech Arsenal</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
        </motion.div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setActiveCategory(index)}
              onMouseLeave={() => setActiveCategory(null)}
              className={`group relative rounded-2xl border-2 ${getBorderColor(
                category.color,
              )} bg-background/50 backdrop-blur-xl`}
            >
              <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${getGradientClass(
                      category.color,
                    )} p-[1px]`}
                  >
                    <div className="w-full h-full rounded-xl bg-background flex items-center justify-center">
                      <category.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-lg">
                    {category.title}
                  </h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="
                        px-3 py-1.5 rounded-lg font-mono
                        text-xs sm:text-sm
                        bg-secondary/50 border border-border/50
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Scroller */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20"
        >
          <div className="relative overflow-hidden py-8 w-full">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="flex gap-4 w-max px-4"
            >
              {[...allTechStack, ...allTechStack].map(
                ({ name, icon: Icon }, i) => (
                  <div
                    key={`${name}-${i}`}
                    className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-border/30"
                  >
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="text-xs sm:text-sm font-mono">{name}</span>
                  </div>
                ),
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
