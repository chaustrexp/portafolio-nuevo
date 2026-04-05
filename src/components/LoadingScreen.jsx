import React, { useEffect, useState } from 'react';

const FULL_NAME = "Cristian Contreras";

const LoadingScreen = ({ onComplete }) => {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const [showSubtitle, setShowSubtitle] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    if (charIndex < FULL_NAME.length) {
      const timeout = setTimeout(() => {
        setDisplayText(FULL_NAME.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 80);
      return () => clearTimeout(timeout);
    } else {
      const subtitleTimer = setTimeout(() => setShowSubtitle(true), 300);
      const fadeTimer = setTimeout(() => setIsFadingOut(true), 1600);
      const completeTimer = setTimeout(() => onComplete(), 2300);
      return () => {
        clearTimeout(subtitleTimer);
        clearTimeout(fadeTimer);
        clearTimeout(completeTimer);
      };
    }
  }, [charIndex, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#030712] flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out ${isFadingOut ? 'opacity-0' : 'opacity-100'}`}
    >
      <div className="relative z-10 flex flex-col items-center px-8 max-w-2xl w-full">
        {/* Modern Label with soft rounding */}
        <div 
          className="mb-10 px-6 py-2 bg-graphite-900/50 border border-white/5 rounded-full text-graphite-400 text-[10px] tracking-[0.4em] uppercase font-bold transition-all duration-1000"
          style={{
            opacity: charIndex > 0 ? 1 : 0,
            transform: charIndex > 0 ? 'translateY(0)' : 'translateY(10px)',
          }}
        >
          System Initializing
        </div>

        {/* Minimalist Typewriter name with modern font weights */}
        <h1 className="text-4xl sm:text-6xl font-light text-white tracking-tighter min-h-[1.2em] flex items-center text-center">
          <span className="font-extrabold mr-3 text-glow">{displayText.split(' ')[0]}</span>
          <span className="opacity-40">{displayText.split(' ')[1]}</span>
          <span
            className="inline-block w-[2px] ml-3"
            style={{
              height: '0.8em',
              background: '#F9FAFB',
              opacity: showCursor ? 0.8 : 0,
              transition: 'opacity 0.1s',
            }}
          />
        </h1>

        {/* Subtitle / Role with glass effect */}
        <div
          className="mt-8 flex items-center gap-6 transition-all duration-1000"
          style={{
            opacity: showSubtitle ? 1 : 0,
            transform: showSubtitle ? 'translateY(0)' : 'translateY(10px)',
          }}
        >
          <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-graphite-700"></div>
          <div className="text-graphite-500 text-[9px] font-black tracking-[0.5em] uppercase">
            Data Analyst & Developer
          </div>
          <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-graphite-700"></div>
        </div>

        {/* Progress indicator - elegant rounded line */}
        <div className="mt-24 w-64 h-[2px] bg-graphite-900 rounded-full overflow-hidden">
          <div
            className="h-full bg-white transition-all shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            style={{
              width: showSubtitle ? '100%' : '0%',
              transitionDuration: '1500ms',
              transitionTimingFunction: 'cubic-bezier(0.65, 0, 0.35, 1)',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
