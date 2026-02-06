import React from "react";
import { motion } from "framer-motion";
import AlbumCard from "./AlbumCard";
import { albums } from "../../data/album";
import useIsMobile from "../../hooks/UseIsMobile";

// Animation logic
const itemVariants = {
  hidden: ({ index, isMobile }) => {
    // middle album
    if (index === 1) {
      return { opacity: 0, scale: 0.95 };
    }

    // mobile → vertical spread
    if (isMobile) {
      return {
        opacity: 0,
        y: index === 0 ? 40 : -40,
        scale: 0.95,
      };
    }

    // desktop → horizontal spread
    return {
      opacity: 0,
      x: index === 0 ? 60 : -60,
      scale: 0.95,
    };
  },

  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 2.8,
      ease: "easeOut",
    },
  },
};

export default function AlbumGrid() {
  const isMobile = useIsMobile();

  return (
    <div className="w-full max-w-6xl px-6">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-black mb-10 tracking-tight text-white"
      >
        DISCOGRAPHY
      </motion.h2>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 place-items-center"
      >
        {albums.map((album, index) => (
          <motion.div
            key={album.id}
            variants={itemVariants}
            custom={{ index, isMobile }}
            className={index === 1 ? "z-20" : "z-10"}
          >
            <AlbumCard album={album} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}


