import React from "react";
import EraBlock from "./EraBlock";

const eras = [
  {
    title: "Die Lit",
    year: "2018",
    mood: "Raw · Minimal · Street",
    color: "bg-black text-white",
    font: "font-dielit",
    // video: "/collage/die lit/23.mp4",
    assets: [
      { type: "image", src: "/collage/die lit/2.jpg", x: "10%", y: "15%", r: -6, w: "w-30 md:w-56" },
      { type: "image", src: "/collage/die lit/3.jpg", x: "80%", y: "30%", r: 8, w: "w-30 md:w-56" },

      { type: "image", src: "/collage/die lit/4.jpg", x: "20%", y: "35%", r: 5, w: "w-30 md:w-56" },
      { type: "image", src: "/collage/die lit/5.jpg", x: "70%", y: "15%", r: -2, w: "w-30 md:w-56" },
      { type: "image", src: "/collage/die lit/6.jpg", x: "5%", y: "60%", r: 4, w: "w-30 md:w-56" },
      { type: "image", src: "/collage/die lit/7.jpg", x: "80%", y: "55%", r: -6, w: "w-30 md:w-76" },
      { type: "image", src: "/collage/die lit/8.jpg", x: "19%", y: "72%", r: -6, w: "w-30 md:w-76" },
      { type: "image", src: "/collage/die lit/9.jpg", x: "60%", y: "30%", r: -9, w: "w-30 md:w-76" },
      { type: "image", src: "/collage/die lit/22.jpg", x: "63%", y: "75%", r: -6, w: "w-30 md:w-76" },
      // { type: "image", src: "/collage/die lit/2.jpg", x: "81%", y: "25%", r: 9, w: "w-30 md:w-76" },
      { type: "video", src: "/collage/die lit/23.mp4", x: "40%", y: "10%", r: 9, w: "w-50 md:w-76" },
      { type: "video", src: "/collage/die lit/24.mp4", x: "40%", y: "75%", r: 9, w: "w-30 md:w-56" },
    ],
  },
  {
    title: "WLR",
    year: "2020",
    mood: "Chaos · Vamp · Industrial",
    color: "bg-neutral-950 text-red-600",
    font: "font-wlr",
    video: "/collage/wlr/2.mp4",
    // assets: [
    //   { src: "/covers/self titled.jpg", x: "20%", y: "50%", r: -10 },
    //   { src: "/images/cross.png", x: "70%", y: "20%", r: 12 },
    // ],
  },
  // {
  //   title: "I AM MUSIC",
  //   year: "2025",
  //   mood: "Rage · Energy · Punk",
  //   color: "bg-white text-black",
  //   font: "font-carti",
  //   titleEffect: "distorted", 
  //   assets: [
  //     { type: "image", src: "/collage/die lit/2.jpg", x: "10%", y: "15%", r: -6, w: "w-40 md:w-56" },
  //     { type: "image", src: "/collage/die lit/3.jpg", x: "60%", y: "30%", r: 8, w: "w-40 md:w-56" },

  //     { type: "image", src: "/collage/die lit/4.jpg", x: "20%", y: "5%", r: 5, w: "w-40 md:w-56" },
  //     { type: "image", src: "/collage/die lit/5.jpg", x: "70%", y: "15%", r: -2, w: "w-40 md:w-56" },
  //     { type: "image", src: "/collage/die lit/6.jpg", x: "5%", y: "60%", r: 4, w: "w-40 md:w-56" },
  //     { type: "image", src: "/collage/die lit/7.jpg", x: "90%", y: "55%", r: -6, w: "w-40 md:w-76" },
  //     { type: "image", src: "/collage/die lit/8.jpg", x: "19%", y: "72%", r: -6, w: "w-40 md:w-76" },
  //     { type: "image", src: "/collage/die lit/9.jpg", x: "63%", y: "39%", r: -9, w: "w-40 md:w-76" },
  //     { type: "image", src: "/collage/die lit/22.jpg", x: "63%", y: "75%", r: -6, w: "w-40 md:w-76" },
  //     { type: "image", src: "/collage/die lit/2.jpg", x: "81%", y: "25%", r: 9, w: "w-40 md:w-76" },
  //     { type: "video", src: "/collage/die lit/23.mp4", x: "46%", y: "80%", r: 9, w: "w-40 md:w-76" },
  //     { type: "video", src: "/collage/die lit/24.mp4", x: "40%", y: "10%", r: 9, w: "w-40 md:w-76" },
  //   ],
  // },
];


export default function EraTimeline() {
  return (
    <section className="w-full">
      {eras.map((era, index) => (
        <EraBlock key={index} era={era} />
      ))}
    </section>
  );
}