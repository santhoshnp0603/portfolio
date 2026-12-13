import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { allProjects } from '../data/projectsData';
import type { ProjectDetail } from '../data/projectsData';
import { ProjectMockup } from './ProjectMockup';
import { MobileScreenPreview } from './MobileMockup';
import { soundFx } from '../utils/sound';

interface GalleryShowcaseItem {
  key: string;
  project: ProjectDetail;
  orientation: 'web' | 'mobile';
  mockupKind: 'saas' | 'health' | 'edtech' | 'robotics' | 'luxury' | 'fintech' | 'tokens' | 'wireframe';
  imageSrc?: string;
}

const isRealImageSrc = (src?: string): boolean => {
  if (!src) return false;
  return src.startsWith('http') || src.startsWith('/') || src.startsWith('data:');
};

interface GalleryRowProps {
  items: GalleryShowcaseItem[];
  direction: 'left' | 'right';
  speedSeconds: number;
  prefersReducedMotion: boolean;
  onSelectProject: (slug: string) => void;
}

const GalleryMarqueeRow: React.FC<GalleryRowProps> = ({
  items,
  direction,
  speedSeconds,
  prefersReducedMotion,
  onSelectProject,
}) => {
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, active: true };
    setIsPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current.active) return;
    const touch = e.touches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;

    // Only scrub horizontally when gesture is clearly horizontal
    if (Math.abs(dx) > Math.abs(dy)) {
      const clamped = Math.max(-180, Math.min(180, dx));
      setDragOffset(clamped);
    }
  };

  const handleTouchEnd = () => {
    touchStartRef.current.active = false;
    setDragOffset(0);
    setIsPaused(false);
  };

  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  const renderTrackItems = (prefix: string, ariaHidden?: boolean) => (
    <div
      className="flex items-center gap-6 sm:gap-10 lg:gap-12 pr-6 sm:pr-10 lg:pr-12"
      aria-hidden={ariaHidden}
    >
      {items.map((item) => {
        const realSrc = isRealImageSrc(item.imageSrc) ? item.imageSrc : undefined;

        return (
          <button
            key={`${prefix}-${item.key}`}
            type="button"
            onClick={() => onSelectProject(item.project.slug)}
            tabIndex={ariaHidden ? -1 : 0}
            aria-label={`Open ${item.project.title}`}
            className={`relative h-[216px] sm:h-[288px] lg:h-[360px] shrink-0 overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.22)] cursor-pointer transition-transform duration-500 hover:scale-[1.02] focus:outline-none ${
              realSrc
                ? 'w-auto'
                : item.orientation === 'mobile'
                  ? 'aspect-[9/19]'
                  : 'aspect-[16/10]'
            }`}
          >
            {realSrc ? (
              <img
                src={realSrc}
                alt={item.project.title}
                className="h-full w-auto max-w-none object-contain block"
                loading="lazy"
                draggable={false}
              />
            ) : item.orientation === 'mobile' ? (
              <div className="w-[210px] h-[443px] origin-top-left scale-[0.488] sm:scale-[0.65] lg:scale-[0.813] bg-[#0A0A0A] pointer-events-none">
                <MobileScreenPreview project={item.project} />
              </div>
            ) : (
              <div className="w-[576px] h-[360px] origin-top-left scale-[0.60] sm:scale-[0.80] lg:scale-100 bg-[#0A0A0A] pointer-events-none">
                <ProjectMockup type={item.mockupKind} accentColor={item.project.accentColor} />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      className={`relative w-full touch-pan-y ${
        prefersReducedMotion ? 'overflow-x-auto px-5 sm:px-10 md:px-[80px]' : 'overflow-hidden'
      }`}
    >
      <div
        className="transition-transform duration-200 ease-out"
        style={{ transform: dragOffset !== 0 ? `translate3d(${dragOffset}px, 0, 0)` : undefined }}
      >
        <div
          className={`${prefersReducedMotion ? 'flex w-max' : trackClass} ${
            isPaused ? 'is-paused' : ''
          }`}
          style={{ '--marquee-speed': `${speedSeconds}s` } as React.CSSProperties}
        >
          {renderTrackItems('set1')}
          {!prefersReducedMotion && renderTrackItems('set2', true)}
        </div>
      </div>
    </div>
  );
};

export const DesignGallerySection: React.FC = () => {
  const navigate = useNavigate();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleSelectProject = (slug: string) => {
    soundFx.playClick();
    navigate(`/projects/${slug}`);
  };

  // Pull existing projects cleanly without generating random assets
  const byId = (id: string) => allProjects.find((p) => p.id === id) || allProjects[0];

  const chronos = byId('chronos-ai');
  const aura = byId('aura-health');
  const kognita = byId('kognita-learn');
  const vanguard = byId('vanguard-robotics');
  const solstice = byId('solstice-atelier');
  const vaultx = byId('vaultx-neobank');

  // Row 1: Left → Right (Websites & Mobile App screens in original proportions)
  const row1Items: GalleryShowcaseItem[] = [
    { key: 'r1-chronos', project: chronos, orientation: 'web', mockupKind: 'saas', imageSrc: chronos.webScreenshot },
    { key: 'r1-kognita', project: kognita, orientation: 'mobile', mockupKind: 'edtech', imageSrc: kognita.mobileScreenshot },
    { key: 'r1-vanguard', project: vanguard, orientation: 'web', mockupKind: 'robotics', imageSrc: vanguard.webScreenshot },
    { key: 'r1-vaultx', project: vaultx, orientation: 'mobile', mockupKind: 'fintech', imageSrc: vaultx.mobileScreenshot },
    { key: 'r1-aura', project: aura, orientation: 'web', mockupKind: 'health', imageSrc: aura.webScreenshot },
    { key: 'r1-tokens', project: chronos, orientation: 'web', mockupKind: 'tokens' },
  ];

  // Row 2: Right → Left (Different speed, alternating web & mobile proportions)
  const row2Items: GalleryShowcaseItem[] = [
    { key: 'r2-solstice', project: solstice, orientation: 'web', mockupKind: 'luxury', imageSrc: solstice.webScreenshot },
    { key: 'r2-vaultx', project: vaultx, orientation: 'mobile', mockupKind: 'fintech', imageSrc: vaultx.mobileScreenshot },
    { key: 'r2-aura', project: aura, orientation: 'web', mockupKind: 'health', imageSrc: aura.webScreenshot },
    { key: 'r2-kognita', project: kognita, orientation: 'mobile', mockupKind: 'edtech', imageSrc: kognita.mobileScreenshot },
    { key: 'r2-wireframe', project: chronos, orientation: 'web', mockupKind: 'wireframe' },
    { key: 'r2-vanguard', project: vanguard, orientation: 'web', mockupKind: 'robotics', imageSrc: vanguard.webScreenshot },
  ];

  return (
    <section
      id="design-gallery"
      className="relative py-24 lg:py-32 bg-[#0145F2] text-white overflow-hidden"
    >
      {/* Clean Editorial Section Heading */}
      <div className="site-container mb-12 sm:mb-16">
        <div className="flex items-center gap-3 font-mono-code text-xs text-white/80 mb-3">
          <span className="font-bold text-white">SHOWCASE //</span>
          <span>DESIGN GALLERY</span>
        </div>
        <h2 className="font-condensed font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase">
          DESIGN GALLERY
        </h2>
      </div>

      {/* Two Infinite Horizontal Image-Scrolling Rows */}
      <div className="flex flex-col gap-8 sm:gap-12 lg:gap-14 w-full overflow-hidden">
        {/* Row 1: Left → Right */}
        <GalleryMarqueeRow
          items={row1Items}
          direction="right"
          speedSeconds={44}
          prefersReducedMotion={prefersReducedMotion}
          onSelectProject={handleSelectProject}
        />

        {/* Row 2: Right → Left (Different Speed) */}
        <GalleryMarqueeRow
          items={row2Items}
          direction="left"
          speedSeconds={58}
          prefersReducedMotion={prefersReducedMotion}
          onSelectProject={handleSelectProject}
        />
      </div>
    </section>
  );
};
