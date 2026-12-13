import React from 'react';
import { motion } from 'framer-motion';
import { soundFx } from '../utils/sound';

interface HeroSectionProps {
  onExploreWork: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreWork, onContactClick }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0145F2] text-white pt-24 pb-20 sm:pt-28 sm:pb-24 select-none"
    >
      {/* Subtle Geometric Facet & Scratched Poster Texture Layer */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 45%, rgba(56, 130, 255, 0.45) 0%, transparent 62%),
            linear-gradient(118deg, rgba(255, 255, 255, 0.08) 0%, transparent 42%),
            linear-gradient(245deg, rgba(0, 32, 130, 0.35) 0%, transparent 48%),
            repeating-linear-gradient(105deg, rgba(255, 255, 255, 0.03) 0px, rgba(255, 255, 255, 0.03) 90px, transparent 90px, transparent 180px)
          `,
        }}
      />

      {/* Subtle Paper Scratch Lines (GPU-friendly static CSS gradients) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `
            repeating-linear-gradient(28deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 1px, transparent 1px, transparent 54px),
            repeating-linear-gradient(-42deg, rgba(255,255,255,0.10) 0px, rgba(255,255,255,0.10) 1px, transparent 1px, transparent 78px)
          `,
        }}
      />

      {/* Top Torn Paper Edge (blends cleanly with #EDF1F5 Canvas Cloud) */}
      <svg
        viewBox="0 0 1440 42"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 w-full h-6 sm:h-9 z-10"
        aria-hidden="true"
      >
        <path
          d="M0,0 L1440,0 L1440,18 L1412,24 L1388,12 L1356,28 L1320,16 L1284,26 L1250,14 L1218,22 L1178,10 L1142,27 L1106,15 L1072,25 L1035,12 L995,29 L962,18 L924,26 L888,14 L852,25 L814,12 L776,27 L740,15 L704,24 L668,11 L630,28 L592,16 L556,26 L518,14 L480,27 L444,15 L408,24 L370,11 L332,26 L296,15 L258,28 L220,13 L182,25 L146,14 L110,27 L72,15 L36,24 L0,16 Z"
          fill="#EDF1F5"
        />
      </svg>

      {/* Bottom Torn Paper Edge (transitions into #EDF1F5 Canvas Cloud) */}
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 w-full h-7 sm:h-10 z-10"
        aria-hidden="true"
      >
        <path
          d="M0,48 L1440,48 L1440,22 L1408,30 L1374,16 L1338,28 L1300,14 L1264,29 L1228,18 L1190,32 L1152,16 L1116,28 L1078,15 L1042,30 L1004,18 L966,31 L930,15 L892,27 L856,14 L818,30 L780,17 L744,29 L706,15 L670,28 L632,16 L594,31 L558,15 L520,27 L484,14 L446,30 L408,16 L372,28 L334,14 L298,29 L260,17 L222,31 L184,15 L148,28 L110,16 L72,29 L36,18 L0,26 Z"
          fill="#EDF1F5"
        />
      </svg>

      {/* Bottom-Left Slowly Rotating Yellow Starburst */}
      <div className="pointer-events-none absolute -bottom-12 -left-12 sm:-bottom-16 sm:-left-16 w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 z-10">
        <svg viewBox="0 0 200 200" className="w-full h-full animate-star-slow-reverse">
          <defs>
            <pattern id="comicDotsHero" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.3" fill="#171B24" fillOpacity="0.16" />
            </pattern>
          </defs>
          <polygon
            points="100,6 120,52 168,26 146,74 196,86 150,114 182,158 132,146 126,196 96,154 56,192 64,142 14,150 48,108 6,78 56,72 36,24 84,50"
            fill="#FFC800"
            stroke="#171B24"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon
            points="100,6 120,52 168,26 146,74 196,86 150,114 182,158 132,146 126,196 96,154 56,192 64,142 14,150 48,108 6,78 56,72 36,24 84,50"
            fill="url(#comicDotsHero)"
          />
        </svg>
      </div>

      {/* Interactive Top-Right Slowly Rotating Starburst CTA (Top-Right Corner) */}
      <motion.button
        type="button"
        onClick={() => {
          soundFx.playClick();
          onContactClick();
        }}
        onMouseEnter={() => soundFx.playHover()}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Let's Connect"
        className="absolute top-16 right-2 sm:top-16 sm:right-4 md:top-3 md:right-6 lg:top-4 lg:right-8 z-30 w-36 h-36 sm:w-48 sm:h-48 lg:w-56 lg:h-56 flex items-center justify-center cursor-pointer focus:outline-none"
      >
        {/* Yellow Motion Tick Lines + Slowly Rotating Star Polygon */}
        <svg viewBox="0 0 220 220" className="w-full h-full overflow-visible">
          <line x1="16" y1="92" x2="2" y2="88" stroke="#FFC800" strokeWidth="4" strokeLinecap="round" />
          <line x1="18" y1="108" x2="0" y2="110" stroke="#FFC800" strokeWidth="4" strokeLinecap="round" />
          <line x1="24" y1="124" x2="8" y2="132" stroke="#FFC800" strokeWidth="4" strokeLinecap="round" />
          <line x1="198" y1="140" x2="214" y2="150" stroke="#FFC800" strokeWidth="4" strokeLinecap="round" />
          <line x1="186" y1="158" x2="202" y2="174" stroke="#FFC800" strokeWidth="4" strokeLinecap="round" />
          <g className="animate-star-slow">
            <polygon
              points="110,8 130,54 176,28 156,74 206,86 162,114 194,156 144,146 138,196 108,156 68,192 76,144 26,152 60,112 18,82 68,76 48,28 94,54"
              fill="#FFC800"
              stroke="#171B24"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
        <span className="absolute font-condensed font-black text-xl sm:text-2xl lg:text-[1.85rem] leading-[0.92] text-[#171B24] text-center uppercase tracking-wide pointer-events-none">
          LET&apos;S
          <br />
          CONNECT
        </span>
      </motion.button>

      {/* Center Editorial Poster Stack */}
      <div className="site-container relative z-20 flex flex-col items-center justify-center text-center py-4">
        {/* PRODUCT DESIGNER Cut-Out Ribbon Badge (Existing Font) */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative mb-6 sm:mb-8 inline-block"
        >
          <div className="relative px-6 sm:px-8 py-2 sm:py-2.5 bg-[#FFC800] border-2 border-[#171B24] shadow-[4px_4px_0px_#171B24] -rotate-1">
            <span className="font-sans-main font-extrabold text-xs sm:text-base tracking-wider uppercase text-[#171B24]">
              PRODUCT DESIGNER
            </span>
          </div>
        </motion.div>

        {/* Main Hero Heading — Exclusively using Botto Zurk */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="font-botto-zurk font-normal text-white tracking-tight leading-[0.94] max-w-6xl mx-auto"
        >
          <span className="block text-[3.75rem] sm:text-[6.2rem] md:text-[7.5rem] lg:text-[9rem] xl:text-[10rem]">
            Designing Digital
          </span>
          <span className="block text-[4rem] sm:text-[6.6rem] md:text-[8rem] lg:text-[9.6rem] xl:text-[10.8rem] mt-1 sm:mt-2">
            Experiences
          </span>
          <span className="block text-[2.25rem] sm:text-[4rem] md:text-[4.8rem] lg:text-[5.5rem] xl:text-[6rem] mt-2 sm:mt-3">
            That Make an{' '}
            <span className="relative inline-block italic pr-1">
              Impact.
              {/* Hand-drawn Yellow Brush Underline */}
              <svg
                viewBox="0 0 220 26"
                preserveAspectRatio="none"
                className="absolute -bottom-2.5 sm:-bottom-3 left-0 w-full h-3.5 sm:h-5 pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M4,18 C58,7 148,5 214,13"
                  fill="none"
                  stroke="#FFC800"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d="M14,22 C74,13 152,11 206,16"
                  fill="none"
                  stroke="#FFC800"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.75"
                />
              </svg>
            </span>
          </span>
        </motion.h1>

        {/* Subheadline (Existing Font) */}
        {/* <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="font-sans-main font-semibold text-base sm:text-xl md:text-2xl text-white max-w-3xl mx-auto mt-8 sm:mt-10 leading-snug"
        >
          I turn complex ideas into simple, intuitive &amp; meaningful experiences.
        </motion.p> */}

        {/* EXPLORE MY WORK Ribbon CTA (Existing Font) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-8 sm:mt-10"
        >
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onExploreWork();
            }}
            onMouseEnter={() => soundFx.playHover()}
            className="group relative inline-flex items-center justify-center px-8 sm:px-10 py-3 sm:py-3.5 bg-[#FFC800] hover:bg-[#FFD633] border-2 border-[#171B24] shadow-[4px_4px_0px_#171B24] hover:shadow-[6px_6px_0px_#171B24] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <span className="font-sans-main font-extrabold text-sm sm:text-base tracking-wider uppercase text-[#171B24]">
              EXPLORE MY WORK
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
