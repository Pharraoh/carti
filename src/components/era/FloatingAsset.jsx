import React from "react";
import { motion } from "framer-motion";

export default function FloatingAsset({
  src,
  x,
  y,
  r,
  w = "w-24 md:w-32",
  h = "auto",
  type = "image",
}) {
  const commonProps = {
    className: `absolute rounded-lg shadow-2xl pointer-events-none ${w}`,
    style: { left: x, top: y, rotate: r },
    animate: { y: [0, -6, 0] },
    transition: {
      duration: Math.random() * 4 + 4,
      repeat: Infinity,
      ease: "easeInOut",
    }
    
  };

  return type === "video" ? (
    <motion.video
      {...commonProps}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      className={`${commonProps.className} opacity-70 mix-blend-screen blur-[0.4px] ${h}`}
    />
  ) : (
    <motion.img
      {...commonProps}
      src={src}
      className={`${commonProps.className} ${h}`}
    />
  );
}

