import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenContactModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Track scroll position with rAF throttling
  useEffect(() => {
    let ticking = false;
    const updateScrolled = () => {
      ticking = false;
      const scrolled = window.scrollY > 40;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrolled);
      }
    };
    updateScrolled();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'tools', label: 'Toolkit' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id: string) => {
    soundFx.playClick();
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-[padding,background-color,border-color,box-shadow] duration-250 ease-out ${
          isScrolled
            ? 'py-3 bg-[#EDF1F5]/95 border-b border-[#D5DDE8] shadow-sm pointer-events-auto'
            : 'py-5 bg-transparent pointer-events-none'
        }`}
      >
        <div className="site-container flex items-center justify-between">
          {/* Brand Logo & Monogram */}
          <button
            onClick={() => handleLinkClick('hero')}
            onMouseEnter={() => soundFx.playHover()}
            className="flex items-center gap-3 text-left group cursor-pointer pointer-events-auto"
          >
            <div className="w-9 h-9 rounded-xl bg-white border border-[#D5DDE8] flex items-center justify-center font-condensed font-black text-base text-[#0145F2] group-hover:border-[#0145F2] transition-colors duration-300 shadow-xs">
              SK
            </div>
            <div className="flex flex-col">
              <span
                className={`font-condensed font-extrabold text-base tracking-wide uppercase transition-colors duration-250 leading-none ${
                  isScrolled
                    ? 'text-[#171B24] group-hover:text-[#0145F2]'
                    : 'text-white group-hover:text-[#FFC800]'
                }`}
              >
                SANTHOSH KUMAR
              </span>
              <span
                className={`font-mono-code text-[10px] tracking-wider uppercase mt-0.5 transition-colors duration-250 ${
                  isScrolled ? 'text-[#64748B]' : 'text-white/80'
                }`}
              >
                UI/UX DESIGNER • 2Y EXP
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 bg-white px-2 py-1.5 rounded-full border border-[#D5DDE8] shadow-xs pointer-events-auto">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  onMouseEnter={() => soundFx.playHover()}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-mono-code tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-white font-semibold bg-[#0145F2]'
                      : 'text-[#64748B] hover:text-[#0145F2] hover:bg-[#0145F2]/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Let's Connect CTA — hidden (opacity-0) until nav background appears */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleLinkClick('contact')}
              onMouseEnter={() => soundFx.playHover()}
              aria-hidden={!isScrolled}
              tabIndex={isScrolled ? 0 : -1}
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0145F2] text-white hover:bg-[#0136C0] font-condensed font-bold text-sm uppercase tracking-wider shadow-sm transition-[opacity,transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                isScrolled
                  ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto cursor-pointer'
                  : 'opacity-0 translate-y-1.5 scale-95 pointer-events-none'
              }`}
            >
              <span>LET&apos;S CONNECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => {
                soundFx.playClick();
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              aria-label="Open navigation menu"
              className="md:hidden w-10 h-10 rounded-xl bg-white border border-[#D5DDE8] flex items-center justify-center text-[#171B24] hover:text-[#0145F2] hover:border-[#0145F2] transition-colors pointer-events-auto"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#EDF1F5] flex flex-col justify-between p-6 pt-24 md:hidden">
          <div className="flex flex-col gap-2">
            <span className="font-mono-code text-[11px] text-[#64748B] mb-4 tracking-widest uppercase">
              // NAVIGATION DIRECTORY
            </span>
            {navLinks.map((link, idx) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="flex items-center justify-between py-3.5 border-b border-[#D5DDE8] text-left group"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono-code text-xs text-[#0145F2] font-semibold">0{idx + 1}</span>
                  <span
                    className={`font-condensed text-3xl font-extrabold uppercase transition-colors ${
                      activeSection === link.id
                        ? 'text-[#0145F2]'
                        : 'text-[#171B24] group-hover:text-[#0145F2]'
                    }`}
                  >
                    {link.label}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#64748B] group-hover:text-[#0145F2] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-[#D5DDE8] flex flex-col gap-4 font-mono-code text-xs text-[#64748B]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0145F2] animate-pulse-subtle" />
              <span className="text-[#171B24] font-medium">Open for opportunities</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <a
                href="mailto:hello@santhoshkumar.design"
                className="text-[#0145F2] font-semibold underline underline-offset-4"
              >
                hello@santhoshkumar.design
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
