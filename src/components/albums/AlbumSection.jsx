import React from "react";
import AlbumGrid from "./AlbumGrid";

export default function AlbumSection() {
  return (
    <section className="h-screen snap-start snap-always flex items-center justify-center bg-black">
      <AlbumGrid />
    </section>
  );
}