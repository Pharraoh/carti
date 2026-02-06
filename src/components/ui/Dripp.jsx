import React from 'react';

const TextDrips = ({ text = "DRIPPING" }) => {
  return (
    <div className="bloody-container">
      {/* Styles */}
      <style>{`
        .bloody-container {
          position: relative;
          background: #000;
          min-height: 400px;
          display: flex;
          justify-content: center;
          align-items: center;
          /* The Filter is applied to the wrapper to merge text + drips */
          filter: url(#goo-drip); 
          overflow: visible;
        }

        .char-wrapper {
          position: relative;
          display: inline-block;
          font-family: 'Courier New', monospace; /* Monospace helps alignment */
          font-weight: 900;
          font-size: 6rem;
          color: #cc0000;
          margin: 0 2px;
        }

        .drip {
          position: absolute;
          background: #cc0000;
          border-radius: 50%;
          /* Start hidden inside the text */
          width: 10px;
          height: 10px;
          top: 60%; 
          left: 50%;
          transform: translateX(-50%);
          z-index: -1; /* Behind the letter so it emerges */
          animation: dripCycle 4s infinite ease-in;
        }

        /* Animation: Form a bulb -> Stretch -> Snap -> Fall */
        @keyframes dripCycle {
          0% {
            top: 60%;
            height: 10px;
            width: 10px;
          }
          40% {
            /* The "Hanging" phase - gravity pulls it down */
            top: 85%;
            height: 25px; /* Elongate */
            width: 8px;   /* Thin out */
          }
          60% {
             /* The "Snap" point */
             top: 100%;
             height: 15px;
             width: 15px;
          }
          80% {
            /* Free fall */
            top: 150%; 
            opacity: 1;
            transform: translateX(-50%) scale(0.8);
          }
          100% {
            /* Reset */
            top: 250%; 
            opacity: 0;
          }
        }
      `}</style>

      {/* Render each letter with its own drips */}
      <div className="text-wrapper">
        {text.split('').map((char, i) => (
          <span key={i} className="char-wrapper">
            {char}
            {/* We add two drips per letter with different timings for chaos */}
            <span 
              className="drip" 
              style={{ 
                animationDelay: `${Math.random() * -3}s`, 
                left: '30%',
                width: '8px' 
              }} 
            />
            <span 
              className="drip" 
              style={{ 
                animationDelay: `${Math.random() * -3}s`, 
                left: '60%', 
                width: '12px' 
              }} 
            />
          </span>
        ))}
      </div>

      {/* The SVG Filter */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id="goo-drip">
            {/* 1. Blur to merge the drip div with the text span */}
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            
            {/* 2. Contrast to sharpen the edges back up */}
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  
                      0 1 0 0 0  
                      0 0 1 0 0  
                      0 0 0 18 -7"
              result="goo"
            />
            
            {/* 3. Composite fixes alpha glitches */}
            <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
          </filter>
        </defs>
      </svg>
    </div>
  );
};

export default TextDrips;