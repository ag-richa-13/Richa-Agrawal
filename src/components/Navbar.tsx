import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { FaBars, FaTimes } from "react-icons/fa";
import logoImg from "@/assets/logo.png";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  /* Navbar glass effect on scroll */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Lock body scroll when menu is open */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* Scroll helper */
  const scrollToSection = (href: string) => {
    setIsOpen(false);
    setTimeout(() => {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass py-3" : "py-5"
      }`}
    >
      <nav className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="https://agricha13.netlify.app/"
          className="flex items-center gap-2 group ml-3"
          whileHover={{ scale: 1.05 }}
          onClick={() => window.location.reload()}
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
              className="text-primary"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              _
            </motion.span>
          </span>
        </motion.a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <motion.button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              whileHover={{ y: -2 }}
              className="relative group font-display text-base font-semibold text-muted-foreground hover:text-primary transition-colors"
            >
              {/* Glow dot */}
              <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />

              {link.name}

              {/* Underline */}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </motion.button>
          ))}

          <Button
            variant="neon"
            size="sm"
            className="font-semibold"
            onClick={() => scrollToSection("#contact")}
          >
            Hire Me
          </Button>
        </div>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? (
            <FaTimes className="w-6 h-6" />
          ) : (
            <FaBars className="w-6 h-6" />
          )}
        </Button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-border"
          >
            <div className="container mx-auto px-4 py-12 space-y-8">
              {navLinks.map((link) => (
                <motion.button
                  key={link.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={() => scrollToSection(link.href)}
                  className="group block w-full text-left font-display text-2xl font-bold text-muted-foreground hover:text-primary transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {/* Accent bar */}
                    <span className="w-2 h-2 rounded-full bg-primary opacity-70 group-hover:scale-125 transition-transform" />
                    {link.name}
                  </div>
                </motion.button>
              ))}

              <Button
                variant="fire"
                className="w-full mt-10 text-lg font-bold"
                onClick={() => scrollToSection("#contact")}
              >
                Hire Me
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
