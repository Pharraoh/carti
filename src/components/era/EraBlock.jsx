import React from "react";
import { motion } from "framer-motion";
import EraCollage from "./EraCollage";
import IamMusic from "../ui/DistText";

export default function EraBlock({ era }) {
  return (
    <section
      className={`relative h-screen snap-start flex items-center justify-center ${era.color} overflow-hidden`}
    >
      {/* Background video */}
      {era.video && (
        <video
          src={era.video}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
      )}

      {/* Collage */}
      <EraCollage assets={era.assets} />

      {/* Text */}
      <div className="relative z-10 text-center">
        {era.titleEffect === "distorted" ? (
          <IamMusic text={era.title} />
        ) : (
          <>
            <h2
              className={`text-6xl md:text-8xl font-black tracking-tight ${
                era.font || ""
              }`}
            >
              {era.title}
            </h2>
            <p className="text-lg opacity-70">{era.year}</p>
            <p className="uppercase tracking-widest text-sm opacity-50">
              {era.mood}
            </p>
          </>
        )}
      </div>

    </section>
  );
}
