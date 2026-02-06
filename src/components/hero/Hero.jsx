import React from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAnglesDown } from '@fortawesome/free-solid-svg-icons';
import cartiImg from "/him/4.jpg"
import DrippingText from "../ui/DrippingText";
import VHSOverlay from "../ui/VHSOverlay";

export default function Hero({ showVHS = true }) {
  return (
    <section className="relative h-[100svh] snap-start snap-always flex items-center justify-center text-center overflow-hidden z-0">
      
      {showVHS && <VHSOverlay />}

      {/* Background glow */}
      {/* <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[500px] h-[500px] bg-red-600/20 blur-3xl rounded-full" />
      </div> */}

      {/* Background Image */}
      <motion.img
        src={cartiImg}
        alt="Playboi Carti"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 0.25, scale: 1 }}
        transition={{
          delay: 0.9,   // waits for text animation
          duration: 1.2,
          ease: "easeOut",
        }}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Main content */}
      <div className="relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 40, letterSpacing: "0.3em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0em" }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-8xl font-black tracking-tight"
        >
          <DrippingText text="PLAYBOI CARTI" />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-4 text-xs tracking-widest opacity-60"
        >
          THE VAMP ERA
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-10 text-xs tracking-widest opacity-50 animate-pulse"
      >
        SCROLL
        <div>
        <FontAwesomeIcon icon={faAnglesDown} />
        </div>
      </motion.div>

    </section>
  );
}
