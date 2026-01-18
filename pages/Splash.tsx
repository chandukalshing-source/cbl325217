
import React, { useEffect, useState } from 'react';

export const Splash: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    setOpacity(1);
    const timer = setTimeout(onFinish, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 bg-emerald-600 flex flex-col items-center justify-center text-white p-6 transition-opacity duration-1000" style={{ opacity }}>
      <div className="bg-white p-6 rounded-[3rem] shadow-2xl mb-8 animate-bounce">
        <i className="fa-solid fa-people-group text-6xl text-emerald-600"></i>
      </div>
      <h1 className="text-4xl font-black mb-2 tracking-tighter uppercase">Labour Connect</h1>
      <p className="text-xl opacity-90 font-medium hindi tracking-wide">मज़दूरों का अपना साथी</p>
      
      <div className="absolute bottom-12 flex flex-col items-center">
        <div className="w-12 h-1 border-2 border-white/20 rounded-full overflow-hidden">
          <div className="w-full h-full bg-white origin-left animate-[loading_2s_ease-in-out_infinite]"></div>
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-widest opacity-60">Made for India</p>
      </div>

      <style>{`
        @keyframes loading {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(1); }
          100% { transform: scaleX(0); transform-origin: right; }
        }
      `}</style>
    </div>
  );
};
