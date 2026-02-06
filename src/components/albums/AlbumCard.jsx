import React from "react";
import { motion } from "framer-motion";

export default function AlbumCard({ album }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="relative group cursor-pointer overflow-hidden rounded-lg w-48 sm:w-56 md:w-64"
    >
      <img
        src={album.cover}
        alt={album.title}
        className="w-full h-full aspect-square object-cover rounded-lg"
      />

      <div className="absolute inset-0 rounded-lg bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h3 className="text-xl font-bold">{album.title}</h3>
        <p className="text-sm opacity-70">{album.year}</p>
        <p className="text-xs mt-2 opacity-60">{album.vibe}</p>
      </div>
    </motion.div>
  );
}
