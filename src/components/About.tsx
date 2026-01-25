import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { LuBriefcaseBusiness } from "react-icons/lu";

import { FaAward, FaGamepad } from "react-icons/fa";

import { FaGraduationCap, FaServer, FaCode } from "react-icons/fa6";

const experiences = [
  {
    title: "Unity Developer (SDE-1)",
    company: "One Verse Gaming",
    period: "Apr 2025 – Sept 2025",
    description:
      "Developing scalable multiplayer game systems with Unity and C#, focusing on performance, real-time sync, and clean architecture.",
    icon: FaGamepad,
    color: "primary",
  },
  {
    title: "Unity Developer (SDE-1)",
    company: "MyTeam11",
    period: "Nov 2023 – Mar 2025",
    description:
      "Built and optimized high-performance mobile games, improved gameplay stability, and earned the 'Quality Enforcer' award for excellence.",
    icon: FaCode,
    color: "ocean",
  },
  {
    title: "Web Development Intern",
    company: "Labdox",
    period: "2023",
    description:
      "Worked on full-stack web applications, backend APIs, and deployment workflows. Recognized as 'Intern of the Month'.",
    icon: FaServer,
    color: "accent",
  },
];

const achievements = [
  { icon: FaAward, title: "Quality Enforcer", subtitle: "MyTeam11" },
  { icon: FaAward, title: "Intern of the Month", subtitle: "Labdox" },
  { icon: FaGraduationCap, title: "B.Tech IT", subtitle: "EC Ajmer, 2023" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-container relative">
      {/* Background decoration */}
      <div className="absolute inset-0 cyber-grid opacity-10" />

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
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-10 h-10 flex items-center justify-center"
            >
              <LuBriefcaseBusiness className="w-8 h-8 text-primary" />
            </motion.div>
            <h2 className="section-title mb-0">
              <span className="gradient-text">ABOUT ME</span>
            </h2>
          </div>
          <p className="section-subtitle mx-auto">
            Turning ideas into engaging, high-performance game experiences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass neon-border rounded-2xl p-8">
              <h3 className="text-2xl font-display font-bold mb-4 text-foreground">
                My Journey as a Game Developer
              </h3>

              <div className="space-y-4 text-muted-foreground font-body text-lg leading-relaxed">
                <p>
                  I’m{" "}
                  <span className="text-primary font-semibold">
                    Richa Agrawal
                  </span>
                  , a Game Developer focused on building immersive and reliable
                  multiplayer gaming experiences.
                </p>

                <p>
                  I specialize in{" "}
                  <span className="text-ocean font-semibold">Unity</span> and{" "}
                  <span className="text-accent font-semibold">C#</span>, with
                  hands-on experience in real-time multiplayer technologies
                  including Mirror Networking, Photon PUN2, and Photon Fusion.
                </p>

                <p>
                  From fast-paced competitive games to scalable backend systems,
                  I enjoy solving complex technical challenges while delivering
                  smooth, engaging gameplay for players.
                </p>
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="glass rounded-xl p-3 sm:p-4 text-center hover:neon-border transition-all duration-300 
             overflow-hidden min-w-0"
                >
                  <achievement.icon className="w-6 h-6 sm:w-8 sm:h-8 text-accent mx-auto mb-1 sm:mb-2" />

                  <p className="font-display font-bold text-[10px] sm:text-sm text-foreground leading-tight break-words">
                    {achievement.title}
                  </p>

                  <p className="text-[9px] sm:text-xs text-muted-foreground leading-tight break-words">
                    {achievement.subtitle}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-display font-bold text-foreground flex items-center gap-2">
              <LuBriefcaseBusiness className="w-5 h-5 text-primary" />
              Experience
            </h3>

            <div className="relative pl-8 border-l-2 border-primary/30 space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.15 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute -left-[2.6rem] w-5 h-5 rounded-full bg-${exp.color} flex items-center justify-center`}
                  >
                    <exp.icon className="w-3 h-3 text-foreground" />
                  </div>

                  <div className="glass rounded-xl p-5 hover:neon-border transition-all duration-300 group">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-display font-bold text-foreground group-hover:text-primary transition-colors">
                        {exp.title}
                      </h4>
                      <span className="font-mono text-xs text-muted-foreground">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-primary text-sm font-semibold mb-2">
                      {exp.company}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
