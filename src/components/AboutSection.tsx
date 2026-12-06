import React from 'react';
import {
  Compass,
  MapPin,
  Clock,
  Briefcase,
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 bg-[#EDF1F5] bg-noise bg-grid-pattern text-[#171B24] border-t border-[#D5DDE8]"
    >
      <div className="site-container">
        {/* Section Index Marker */}
        <div className="flex items-center gap-3 font-mono-code text-xs text-[#64748B] mb-6">
          <span className="text-[#0145F2] font-bold">02 //</span>
          <span>ABOUT ME &amp; DESIGN ETHOS</span>
        </div>

        {/* Large Editorial Headline */}
        <div className="mb-14 sm:mb-16 max-w-4xl">
          <h2 className="font-condensed font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#0145F2] leading-[0.98] uppercase">
            BEHIND EVERY PIXEL, <br />
            <span className="text-[#171B24] font-bold">THERE&apos;S A PURPOSE.</span>
          </h2>
        </div>

        {/* Asymmetrical Split Grid (Matches target layout: Left full-height Portrait, Right Content + 2x2 Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column (5 Cols): Full-Height Editorial Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative group overflow-hidden rounded-2xl border border-[#D5DDE8] bg-white p-2 shadow-sm flex-1 flex flex-col">
              <div className="relative w-full flex-1 min-h-[380px] sm:min-h-[440px] lg:min-h-0 rounded-xl overflow-hidden bg-[#F7F9FC] flex items-center justify-center">
                {/* Stylized Modern Creative Portrait SVG */}
                <svg
                  viewBox="0 0 400 480"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="bgGradLight" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F7F9FC" />
                      <stop offset="100%" stopColor="#E3E9F0" />
                    </linearGradient>
                  </defs>
                  {/* Subtle Geometric Graphic Art */}
                  <rect width="400" height="480" fill="url(#bgGradLight)" />
                  <circle cx="200" cy="180" r="140" fill="none" stroke="#D5DDE8" strokeWidth="1.2" />
                  <circle cx="200" cy="180" r="100" fill="none" stroke="#0145F2" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 6" />

                  {/* Stylized Minimalist Silhouette */}
                  <path
                    d="M 200 110 C 160 110 145 140 145 185 C 145 235 170 255 200 255 C 230 255 255 235 255 185 C 255 140 240 110 200 110 Z"
                    fill="#171B24"
                    stroke="#0145F2"
                    strokeOpacity="0.2"
                    strokeWidth="2"
                  />
                  {/* Shoulders */}
                  <path
                    d="M 120 380 C 120 290 150 270 200 270 C 250 270 280 290 280 380 Z"
                    fill="#1E2430"
                    stroke="#0145F2"
                    strokeOpacity="0.15"
                    strokeWidth="2"
                  />
                  {/* Modern Designer Eyewear Accent */}
                  <rect x="165" y="165" width="28" height="18" rx="4" fill="none" stroke="#0145F2" strokeWidth="3" />
                  <rect x="207" y="165" width="28" height="18" rx="4" fill="none" stroke="#0145F2" strokeWidth="3" />
                  <line x1="193" y1="174" x2="207" y2="174" stroke="#0145F2" strokeWidth="3" />

                  {/* Typography overlay */}
                  <text x="200" y="440" textAnchor="middle" fill="#64748B" fontFamily="JetBrains Mono" fontSize="11" letterSpacing="2.5">
                    SANTHOSH KUMAR // BORN TO CRAFT
                  </text>
                  <text x="200" y="458" textAnchor="middle" fill="#0145F2" fontFamily="JetBrains Mono" fontSize="10" fontWeight="600">
                    28.6139° N, 77.2090° E • 2Y EXP
                  </text>
                </svg>

                {/* Corner Accents */}
                <div className="absolute top-3 left-3 font-mono-code text-[10px] text-[#0145F2] font-semibold bg-white/95 px-2.5 py-1 rounded-md border border-[#D5DDE8]">
                  PORTRAIT // ARCHIVE 2026
                </div>
                <div className="absolute bottom-3 right-3 font-mono-code text-[10px] text-[#64748B] bg-white/95 px-2.5 py-1 rounded-md border border-[#D5DDE8]">
                  CREATIVE TECHNOLOGIST
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7 Cols): Top Editorial Narrative + Bottom 2x2 Personal Details Cards */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            {/* Editorial Narrative */}
            <div className="space-y-6 text-base sm:text-lg lg:text-xl text-[#64748B] font-sans-main leading-relaxed">
              <p>
                Over the past 2 years of intensive product design, I have focused on the nexus of{' '}
                <strong className="text-[#171B24] font-semibold">user behavioral psychology</strong>,{' '}
                <strong className="text-[#171B24] font-semibold">systemic component architecture</strong>, and{' '}
                <strong className="text-[#171B24] font-semibold">modern front-end implementation</strong>. I craft software that feels instantly intuitive, aesthetically striking, and engineered for high commercial utility.
              </p>

              <p>
                Combining deep design craft in Figma and Framer with modern web standards, I bridge the critical gap between product ideas, clean design tokens, and production-ready code.
              </p>

              <p>
                My approach centers on stripping away friction, bringing mathematical precision to typographic hierarchy, and ensuring every micro-interaction gives tactile confirmation to the user.
              </p>
            </div>

            {/* 2x2 Personal Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono-code text-xs">
              <div className="p-5 rounded-xl bg-white border border-[#D5DDE8] flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-[#64748B] mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0145F2]" />
                  <span>BASED IN</span>
                </div>
                <span className="text-[#171B24] font-bold text-sm">India</span>
                <span className="text-[11px] text-[#64748B] mt-0.5">New Delhi &amp; Bengaluru</span>
              </div>

              <div className="p-5 rounded-xl bg-white border border-[#D5DDE8] flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-[#64748B] mb-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-[#0145F2]" />
                  <span>ROLE &amp; EXP</span>
                </div>
                <span className="text-[#171B24] font-bold text-sm">UI/UX Designer</span>
                <span className="text-[11px] text-[#0145F2] font-semibold mt-0.5">2 Years Experience</span>
              </div>

              <div className="p-5 rounded-xl bg-white border border-[#D5DDE8] flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-[#64748B] mb-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#0145F2]" />
                  <span>FOCUS</span>
                </div>
                <span className="text-[#171B24] font-bold text-sm">Product Design</span>
                <span className="text-[11px] text-[#64748B] mt-0.5">&amp; Digital Experiences</span>
              </div>

              <div className="p-5 rounded-xl bg-white border border-[#D5DDE8] flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-[#64748B] mb-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0145F2]" />
                  <span>AVAILABILITY</span>
                </div>
                <span className="text-[#0145F2] font-bold text-sm">Open to Opportunities</span>
                <span className="text-[11px] text-[#64748B] mt-0.5">Full-Time &amp; High-Growth Roles</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
