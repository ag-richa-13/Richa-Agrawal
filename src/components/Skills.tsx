import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Gamepad2, Database, Wrench, Cpu, Network } from "lucide-react";

const skillCategories = [
  {
    title: "Game Development",
    icon: Gamepad2,
    color: "primary",
    skills: [
      { name: "Unity", level: 95 },
      { name: "C#", level: 90 },
      { name: "Game Mechanics", level: 88 },
      { name: "UI/UX Design", level: 85 },
    ],
  },
  {
    title: "Multiplayer & Networking",
    icon: Network,
    color: "ocean",
    skills: [
      { name: "Mirror Networking", level: 88 },
      { name: "PUN2 / Photon", level: 90 },
      { name: "Real-time Systems", level: 85 },
      { name: "Addressables", level: 80 },
    ],
  },
  {
    title: "Programming",
    icon: Code2,
    color: "accent",
    skills: [
      { name: "C++", level: 75 },
      { name: "JavaScript", level: 85 },
      { name: "TypeScript", level: 80 },
      { name: "HTML/CSS", level: 90 },
    ],
  },
  {
    title: "Web Development",
    icon: Cpu,
    color: "primary",
    skills: [
      { name: "React.js", level: 85 },
      { name: "Node.js", level: 82 },
      { name: "Express.js", level: 80 },
      { name: "REST APIs", level: 88 },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    color: "ocean",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "PostgreSQL", level: 78 },
      { name: "Prisma ORM", level: 75 },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    color: "accent",
    skills: [
      { name: "Git / GitHub", level: 92 },
      { name: "VS Code", level: 95 },
      { name: "Android Studio", level: 78 },
      { name: "Figma", level: 70 },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const getColorClass = (color: string) => {
    switch (color) {
      case "primary":
        return "from-primary to-primary-glow";
      case "ocean":
        return "from-ocean to-primary";
      case "accent":
        return "from-accent to-accent-glow";
      default:
        return "from-primary to-primary-glow";
    }
  };

  const getIconColor = (color: string) => {
    switch (color) {
      case "primary":
        return "text-primary";
      case "ocean":
        return "text-ocean";
      case "accent":
        return "text-accent";
      default:
        return "text-primary";
    }
  };

  return (
    <section id="skills" className="section-container relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />

      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
              className="w-10 h-10 flex items-center justify-center"
            >
              <Cpu className="w-8 h-8 text-primary" />
            </motion.div>
            <h2 className="section-title mb-0">
              <span className="gradient-text">SKILLS & TOOLS</span>
            </h2>
          </div>
          <p className="section-subtitle mx-auto">
            Technologies I work with to bring games and apps to life
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + categoryIndex * 0.1 }}
              className="glass rounded-2xl p-6 hover:neon-border transition-all duration-300 group"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:animate-pulse`}
                >
                  <category.icon
                    className={`w-6 h-6 ${getIconColor(category.color)}`}
                  />
                </div>
                <h3 className="font-display font-bold text-foreground text-lg">
                  {category.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: 0.4 + categoryIndex * 0.1 + skillIndex * 0.05,
                    }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-body text-sm text-foreground">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={
                          isInView ? { width: `${skill.level}%` } : { width: 0 }
                        }
                        transition={{
                          duration: 1,
                          delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.05,
                        }}
                        className={`h-full rounded-full bg-gradient-to-r ${getColorClass(
                          category.color
                        )}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech icons showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6 font-mono text-sm">
            CORE TECHNOLOGIES
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Unity",
              "C#",
              "React",
              "Node.js",
              "TypeScript",
              "Photon",
              "MongoDB",
              "PostgreSQL",
            ].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.9 + i * 0.05 }}
                className="px-4 py-2 glass rounded-lg font-mono text-sm hover:neon-border transition-all duration-300 cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
