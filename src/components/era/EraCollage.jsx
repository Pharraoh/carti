import React from "react";
import FloatingAsset from "./FloatingAsset";

export default function EraCollage({ assets }) {
  if (!assets || assets.length === 0) return null;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {assets.map((a, i) => (
        <FloatingAsset key={i} {...a} />
      ))}
    </div>
  );
}
