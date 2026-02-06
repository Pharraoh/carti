import React from "react";
import { motion } from "framer-motion";
import IamMusic from "../ui/DistText";
import "./FinalEra.css";
import TinyFooter from "../ui/TinyFooter"

export default function FinalEra() {
  return (
    <section className="relative h-screen snap-start bg-black overflow-hidden flex items-center justify-center">

      {/* PAPER PANEL */}
      <div className="paper relative z-10 w-[95%] h-[80%] bg-white shadow-2xl flex items-center px-16 drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]">

        {/* TRACKLIST */}
        <div className="w-1/2 sm:w-1/4 h-full overflow-hidden mask-gradient text-black font-mono uppercase tracking-widest opacity-70 text-[10px] sm:text-xs md:text-sm">

          <div className="animate-vertical-marquee space-y-1 sm:space-y-2">
            <p>01. POP OUT</p>
            <p>02. CRUSH</p>
            <p>03. K POP</p>
            <p>04. EVIL JORDAN</p>
            <p>05. MOJO JOJO</p>
            <p>06. PHILLY</p>
            <p>07. RADAR</p>
            <p>08. RATHER LIE</p>
            <p>09. FINE SHIT</p>
            <p>10. BACKDOOR</p>
            <p>11. TOXIC</p>
            <p>12. MUNYUN</p>
            <p>13. CRANK</p>
            <p>14. CHARGE DEM HOES A FEE</p>
            <p>15. GOOD CREDIT</p>
            <p>16. I SEEEEEE YOU BABY BOI</p>
            <p>17. WAKE UP F1LTHY</p>
            <p>18. JUMPIN</p>
            <p>19. TRIM</p>
            <p>20. COCAINE NOSE</p>
            <p>21. WE NEED ALL DA VIBES</p>
            <p>22. OLYMPIAN</p>
            <p>23. OPM BABI</p>
            <p>24. TWIN TRIM</p>
            <p>25. LIKE WEEZY</p>
            <p>26. DIS 1 GOT IT</p>
            <p>27. WALK</p>
            <p>28. HBA</p>
            <p>29. OVERLY</p>
            <p>30. SOUTH ATLANTA BABY</p>

            {/* duplicate for seamless loop */}
            {/* <p>01. POP OUT</p>
            <p>02. CRUSH</p>
            <p>03. K POP</p>
            <p>04. EVIL JORDAN</p> */}
          </div>

        </div>

        {/* <div className="w-1/2 sm:w-1/4 h-full overflow-hidden text-black font-mono uppercase tracking-widest opacity-70 text-[10px] sm:text-xs md:text-sm">

  <div className="pt-10 sm:pt-14 animate-vertical-marquee space-y-1 sm:space-y-2"> */}
    {/* tracks */}
  {/* </div>

</div> */}


        {/* TYPOGRAPHY */}
        <div className="flex-1 flex items-center justify-center">
          <IamMusic />
        </div>
      </div>

      {/* CARTI IMAGE */}
      {/* <motion.img
        src="/him/4.jpg"
        alt="Carti"
        initial={{ y: 80, scale: 0.95 }}
        whileInView={{ y: 0, scale: 1 }}
        animate={{ y: [0, -12, 0] }}   // 👈 levitation
        transition={{
            y: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            },
            scale: {
            duration: 1.2,
            ease: "easeOut",
            },
        }}
        className="absolute right-[-5%] bottom-[28%] h-[65%] z-20 pointer-events-none drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]"
      /> */}

      <TinyFooter />
    </section>
  );
}
