import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import logoImg from "@/assets/logo.png";

export default function Footer() {
  return (
    <footer className="relative py-12 border-top border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden bg-secondary neon-border border border-primary/40">
              <img
                src={logoImg}
                alt="Richa logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display font-bold text-xl text-foreground tracking-wide">
              RA
              <motion.span
                className="text-accent"
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                _
              </motion.span>
            </span>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-center md:text-left space-y-2"
          >
            <p className="text-gray-300 text-xs md:text-sm font-light tracking-widest opacity-90">
              Designing Worlds • Building Gameplay • Shipping Experiences
            </p>

            <div className="flex flex-col md:flex-row justify-center md:justify-start items-center text-xs md:text-sm font-light gap-1 md:gap-0">
              <span className="text-gray-400">
                © {new Date().getFullYear()}
              </span>
              <span className="hidden md:block mx-3 text-accent">•</span>
              <span className="text-gray-400">
                Game Developer & Creative Coder
              </span>
              <span className="bg-gradient-to-r from-primary to-ocean bg-clip-text text-transparent md:ml-2 font-medium">
                Richa Agrawal
              </span>
            </div>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4"
          >
            <a
              href="https://github.com/ag-richa-13"
              className="text-muted-foreground hover:text-foreground transition-all transform hover:scale-110 hover:-translate-y-1 duration-300 ease-out"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="w-5 h-5 md:w-6 md:h-6 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]" />
            </a>

            <a
              href="https://www.linkedin.com/in/ag-richa-13s/"
              className="text-muted-foreground hover:text-foreground transition-all transform hover:scale-110 hover:-translate-y-1 duration-300 ease-out"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="w-5 h-5 md:w-6 md:h-6 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]" />
            </a>

            <a
              href="https://www.instagram.com/r.i._c.h.a/"
              className="text-muted-foreground hover:text-foreground transition-all transform hover:scale-110 hover:-translate-y-1 duration-300 ease-out"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="w-5 h-5 md:w-6 md:h-6 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]" />
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
