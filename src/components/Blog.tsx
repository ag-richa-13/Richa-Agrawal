import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "./ui/button";
import {
  FaExternalLinkAlt,
  FaBookOpen,
  FaCalendarAlt,
  FaRegClock,
  FaArrowRight,
} from "react-icons/fa";

const blogPosts = [
  {
    title: "Streamlined In-App Updates: Unity & Custom Android Library",
    description:
      "A deep dive into implementing seamless in-app updates for Unity games using a custom Android library. Learn how to keep your players on the latest version without friction.",
    date: "2024",
    readTime: "8 min read",
    tags: ["Unity", "Android", "C#", "Mobile"],
    url: "https://agricha-13.medium.com/streamlined-in-app-updates-unity-custom-android-library-71fbd08cc56e",
    featured: true,
  },
  {
    title: "Bringing Tic-Tac-Toe Online: Multiplayer with PUN2",
    description:
      "How I transformed a classic game into an online multiplayer experience using Photon Unity Networking 2. Covers matchmaking, room management, and synchronized gameplay.",
    date: "2024",
    readTime: "12 min read",
    tags: ["Unity", "PUN2", "Multiplayer", "Networking"],
    url: "https://agricha-13.medium.com/bringing-tic-tac-toe-online-build-a-multiplayer-game-with-pun2-fd97a39b3bce",
    featured: true,
  },
  {
    title: "Unity X Android Image Picker — Gallery, Camera & Crop",
    description:
      "A comprehensive guide to integrating native Android image picking functionality in Unity games. Includes gallery access, camera capture, and image cropping features.",
    date: "2024",
    readTime: "10 min read",
    tags: ["Unity", "Android", "Native Plugin", "C#"],
    url: "https://agricha-13.medium.com/unity-x-android-image-picker-gallery-camera-crop-8c5c141e4bae",
    featured: true,
  },
];

export default function Blog() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="blog" className="section-container relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/3 to-background" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-ocean/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />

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
                rotateY: [0, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
              className="w-10 h-10 flex items-center justify-center"
            >
              <FaBookOpen className="w-8 h-8 text-primary" />
            </motion.div>
            <h2 className="section-title mb-0">
              <span className="gradient-text">BLOG & ARTICLES</span>
            </h2>
          </div>
          <p className="section-subtitle mx-auto">
            Sharing knowledge from my game development journey
          </p>
        </motion.div>

        {/* Blog grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
              className="group"
            >
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                <div className="glass rounded-2xl p-6 h-full flex flex-col hover:neon-border transition-all duration-500 relative overflow-hidden">
                  {/* Animated gradient background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-ocean/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Meta info */}
                    <div className="flex items-center gap-4 mb-4 text-xs font-mono text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <FaCalendarAlt className="w-3 h-3" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaRegClock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-3">
                      {post.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs font-mono bg-secondary/80 rounded text-primary/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Read more */}
                    <div className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                      <span>Read Article</span>
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <FaArrowRight className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </a>
            </motion.article>
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 flex justify-center"
        >
          <Button variant="neon" size="lg" asChild className="w-full sm:w-auto">
            <a
              href="https://medium.com/@agricha-13"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center"
            >
              <FaExternalLinkAlt className="w-4 h-4 mr-2" />
              View All Articles on Medium
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
