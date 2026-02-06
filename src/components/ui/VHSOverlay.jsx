import React from "react";

export default function VHSOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      
      {/* Grain */}
      <div className="absolute inset-0 opacity-[0.35] animate-grain bg-[radial-gradient(circle,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[length:3px_3px]" />

      {/* Dust */}
      {/* <div className="absolute inset-0 opacity-[0.25] animate-dust bg-[radial-gradient(circle,rgba(255,255,255,0.35)_1px,transparent_1px)] bg-[length:120px_120px]" /> */}

      {/* Scratches */}
      <div className="absolute inset-0 opacity-[0.15] animate-scratch bg-[linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[length:3px_100%]" />

      {/* Grain ii */}
      <div
        className="pointer-events-none absolute inset-0 z-20 opacity-[0.35]"
        style={{
          backgroundImage: `
            repeating-radial-gradient(circle at 0 0, transparent 0, rgba(255,255,255,0.15) 1px, transparent 2px),
            repeating-linear-gradient(transparent 0, rgba(255,255,255,0.12) 1px, transparent 2px)
          `,
          animation: "grain 0.6s steps(10) infinite",
        }}
      />
    </div>
  );
}

  