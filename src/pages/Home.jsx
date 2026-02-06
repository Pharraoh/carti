import React from 'react';
import Hero from "../components/hero/Hero";
import Navbar from "../components/layout/Navbar";
import AlbumSection from '../components/albums/AlbumSection';
import EraTimeline from '../components/era/EraTimeline';
import FinalEra from '../components/era/FinalEra';


export default function Home() {
  return (
    <>
      <div className="h-screen overflow-y-scroll snap-y snap-mandatory">
        <Navbar />
        <Hero showVHS={true} />
        <AlbumSection />
        <EraTimeline />
        <FinalEra />
      </div>
    </>
  );
}
