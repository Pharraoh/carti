import React from "react";
import { motion } from "framer-motion";

export default function DrippingText({ text }) {
  return (
    <div className="relative inline-block">

      {/* Solid Text */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 font-nosifer text-6xl md:text-8xl text-red-600 tracking-tight"
      >
        {text}
      </motion.h1>

      {/* Melt Layer */}
      <motion.h1
        aria-hidden
        className="absolute left-0 top-0 z-10 font-nosifer text-6xl md:text-8xl text-red-700 tracking-tight blur-[1px]"
        animate={{
          y: [0, 10, 25],
          scaleY: [1, 1.1, 1.3],
          opacity: [0.6, 0.4, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {text}
      </motion.h1>

      {/* Drips */}
      <div className="absolute left-0 top-full w-full pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ height: 0, y: 0, opacity: 0.8 }}
            animate={{
              height: [0, 60, 20],
              y: [0, 80, 140],
              opacity: [1, 1, 0],
            }}
            transition={{
              delay: 1 + i * 0.4,
              duration: 2.8,
              repeat: Infinity,
              repeatDelay: 1.5,
              ease: "easeIn",
            }}
            className="absolute w-2 bg-red-700 rounded-b-full"
            style={{
              left: `${20 + i * 12}%`,
            }}
          />
        ))}
      </div>

    </div>
  );
}
