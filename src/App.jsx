import React from "react";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Home from "./pages/Home";
import Grain from "./components/ui/Grain";
import VHSOverlay from "./components/ui/VHSOverlay";
import DistortedText from "./components/ui/DistortedText";
import DistText from "./components/ui/DistText"
import Preloader from "./components/ui/Preloader";

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="bg-black text-white">
      {/* <DistText /> */}
      {/* <DistortedText /> */}
      <AnimatePresence>
        {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && <Home />}
      {/* <VHSOverlay /> */}
      {/* <Grain/> */}
    </div>
  );
}

export default App;