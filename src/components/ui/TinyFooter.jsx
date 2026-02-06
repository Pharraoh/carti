import React from 'react';

function TinyFooter() {
  return (
    <div className="absolute bottom-0 left-0 w-full bg-white overflow-hidden z-50 h-8 flex items-center border-t border-black">
      <div className="animate-marquee whitespace-nowrap font-body text-xs text-black font-bold uppercase tracking-widest">
        <span className="mr-16">
          /// WARNING: HIGH VOLTAGE /// OPIUM /// DO NOT TOUCH /// SYSTEM OVERLOAD /// KING VAMP /// PHARRAOH 
        </span>
        <span className="mr-16">
          /// WARNING: HIGH VOLTAGE /// OPIUM /// DO NOT TOUCH /// SYSTEM OVERLOAD /// KING VAMP /// PHARRAOH
        </span>
        <span className="mr-16">
          /// WARNING: HIGH VOLTAGE /// OPIUM /// DO NOT TOUCH /// SYSTEM OVERLOAD /// KING VAMP /// PHARRAOH
        </span>
      </div>
    </div>
  );
}


export default TinyFooter;