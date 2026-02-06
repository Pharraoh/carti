import React from "react";

export default function Grain() {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-20 opacity-[0.35]"
        style={{
          backgroundImage: `
            repeating-radial-gradient(circle at 0 0, transparent 0, rgba(255,255,255,0.15) 1px, transparent 2px),
            repeating-linear-gradient(transparent 0, rgba(255,255,255,0.12) 1px, transparent 2px)
          `,
          animation: "grain 0.6s steps(10) infinite",
        }}
      />
    );
  }
  