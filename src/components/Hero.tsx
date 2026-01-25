import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { ChevronDown, Download, Gamepad2 } from "lucide-react";
import Scene3D from "./Scene3D";

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <Scene3D />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-background/50 to-background z-[1]" />

      {/* Cyber grid */}
      <div className="absolute inset-0 cyber-grid opacity-30 z-[1]" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Glitch title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border"
          >
            <Gamepad2 className="w-5 h-5 text-primary" />
            <span className="text-primary font-mono text-sm tracking-wider">
              GAME DEVELOPER
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight"
          >
            <span className="text-foreground">RICHA</span>
            <br />
            <span className="gradient-text">AGRAWAL</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground font-body max-w-2xl mx-auto"
          >
            Crafting{" "}
            <span className="text-ocean">immersive game experiences</span> with
            <span className="text-primary"> Unity</span> &
            <span className="text-accent"> C#</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="font-mono text-sm text-muted-foreground"
          >
            SDE-1 @ One Verse Gaming • Unity • C# • Multiplayer Systems
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex flex-wrap gap-4 justify-center pt-8"
          >
            <Button variant="hero" size="xl" onClick={scrollToProjects}>
              <Gamepad2 className="w-5 h-5 mr-2" />
              View Projects
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a
                href="https://drive.google.com/file/d/1KP80H7Sdx2YEHOy-MIRrTYEpQPZ1SmqJ/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="w-5 h-5 mr-2" />
                Download CV
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="cursor-pointer"
            onClick={scrollToProjects}
          >
            <ChevronDown className="w-8 h-8 text-primary animate-pulse" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
