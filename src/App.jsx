import React from "react";
import Home from "./pages/Home";
import Grain from "./components/ui/Grain";
import VHSOverlay from "./components/ui/VHSOverlay";
import DistortedText from "./components/ui/DistortedText";
import DistText from "./components/ui/DistText"

function App() {
  return (
    <div className="bg-black text-white">
      {/* <DistText /> */}
      {/* <DistortedText /> */}
      <Home />
      {/* <VHSOverlay /> */}
      {/* <Grain/> */}
    </div>
  );
}

export default App;
