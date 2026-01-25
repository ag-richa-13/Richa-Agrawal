import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";
import { FaMedium, FaWhatsapp, FaXTwitter, FaGamepad } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import { HiOutlinePaperAirplane } from "react-icons/hi2";
import { useToast } from "@/hooks/use-toast";
import { FaFileAlt } from "react-icons/fa";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xykgwyoq";

const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/ag-richa-13",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/ag-richa-13s/",
  },
  {
    name: "Twitter",
    icon: FaXTwitter,
    url: "https://twitter.com/IAMRICHAAGRAWAL",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "https://www.instagram.com/r.i._c.h.a/",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    url: "https://www.facebook.com/ag.richa13",
  },
  {
    name: "Medium",
    icon: FaMedium,
    url: "https://medium.com/@agricha-13",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        toast({
          title: "Message Sent 🚀",
          description: "Thanks for reaching out! I'll get back to you soon.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      toast({
        title: "Something went wrong ❌",
        description: "Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-container relative">
      <div className="absolute inset-0 cyber-grid opacity-10" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-primary/5 blur-[150px] rounded-full" />

      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-4 text-center sm:text-left">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-10 h-10 flex items-center justify-center"
            >
              <HiOutlinePaperAirplane className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
            </motion.div>

            <h2 className="section-title mb-0 leading-tight">
              <span className="gradient-text">GET IN TOUCH</span>
            </h2>
          </div>

          <p className="section-subtitle mx-auto">
            Let's create something amazing together
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-full"
          >
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 neon-border h-full flex flex-col"
            >
              <h3 className="font-display text-2xl font-bold mb-6 text-foreground text-center sm:text-left">
                Send a Message
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-mono text-muted-foreground mb-2">
                    Your Name
                  </label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-mono text-muted-foreground mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-mono text-muted-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell me about your project..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="fire"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  <HiOutlinePaperAirplane className="w-5 h-5 mr-2" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </div>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8 h-full flex flex-col"
          >
            <div className="glass rounded-2xl p-6 lg:p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-2xl font-bold">
                  Quick Connect
                </h3>
                <FaGamepad className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Prefer chat over forms? Reach out directly.
              </p>
              <div className="space-y-3 text-sm">
                <a
                  href="mailto:agrawalricha013@gmail.com"
                  className="flex items-center gap-3 rounded-xl bg-secondary/50 hover:bg-secondary px-4 py-3 transition-colors"
                >
                  <SiGmail className="w-4 h-4 text-primary" />
                  <span className="truncate">agrawalricha013@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/919079531049"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-secondary/50 hover:bg-secondary px-4 py-3 transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-emerald-400" />
                  <span className="truncate">WhatsApp: +91 9079531049</span>
                </a>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 lg:p-8">
              <h3 className="font-display text-xl font-bold mb-2">
                Player Social Hub
              </h3>
              <p className="text-xs text-muted-foreground mb-4">
                Find me where devs, gamers, and creators hang out.
              </p>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-ocean/40 rounded-full blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="relative w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-tr from-secondary/70 to-background border border-border/60 group-hover:border-primary/80 group-hover:scale-110 group-hover:-rotate-3 transition-all">
                      <link.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <span className="mt-2 block text-[10px] text-center text-muted-foreground group-hover:text-foreground">
                      {link.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <Button
              variant="heroOutline"
              size="xl"
              className="w-full mt-auto"
              asChild
            >
              <a
                href="https://drive.google.com/file/d/1KP80H7Sdx2YEHOy-MIRrTYEpQPZ1SmqJ/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFileAlt className="w-5 h-5 mr-2" />
                Download Resume
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
