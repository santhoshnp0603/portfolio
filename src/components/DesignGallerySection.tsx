import React from 'react';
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
  onSelectProject: (slug: string) => void;
}

const GalleryMarqueeRow: React.FC<GalleryRowProps> = ({
  items,
  direction,
  speedSeconds,
  onSelectProject,
}) => {
  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  const renderTrackItems = (prefix: string, ariaHidden?: boolean) => (
    <div className="flex items-center gap-0 m-0 p-0 shrink-0" aria-hidden={ariaHidden}>
      {items.map((item) => {
        const realSrc = isRealImageSrc(item.imageSrc) ? item.imageSrc : undefined;

        return (
          <button
            key={`${prefix}-${item.key}`}
            type="button"
            onClick={() => onSelectProject(item.project.slug)}
            tabIndex={ariaHidden ? -1 : 0}
            aria-label={`Open ${item.project.title}`}
            className={`relative block m-0 p-0 border-0 rounded-none shadow-none h-[216px] sm:h-[288px] lg:h-[360px] shrink-0 overflow-hidden cursor-pointer focus:outline-none ${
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
                className="h-full w-auto max-w-none object-contain block m-0 p-0"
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
    <div className="relative w-full overflow-hidden m-0 p-0">
      <div
        className={`${trackClass} m-0 p-0`}
        style={
          {
            '--marquee-speed': `${speedSeconds}s`,
            animationPlayState: 'running',
          } as React.CSSProperties
        }
      >
        {renderTrackItems('set1')}
        {renderTrackItems('set2', true)}
      </div>
    </div>
  );
};

export const DesignGallerySection: React.FC = () => {
  const navigate = useNavigate();

  const handleSelectProject = (slug: string) => {
    soundFx.playClick();
    navigate(`/projects/${slug}`);
  };

  const byId = (id: string) => allProjects.find((p) => p.id === id) || allProjects[0];

  const chronos = byId('chronos-ai');
  const aura = byId('aura-health');
  const kognita = byId('kognita-learn');
  const vanguard = byId('vanguard-robotics');
  const solstice = byId('solstice-atelier');
  const vaultx = byId('vaultx-neobank');

  // Row 1: Left → Right continuous edge-to-edge strip
  const row1Items: GalleryShowcaseItem[] = [
    { key: 'r1-chronos', project: chronos, orientation: 'web', mockupKind: 'saas', imageSrc: chronos.webScreenshot },
    { key: 'r1-kognita', project: kognita, orientation: 'mobile', mockupKind: 'edtech', imageSrc: kognita.mobileScreenshot },
    { key: 'r1-vanguard', project: vanguard, orientation: 'web', mockupKind: 'robotics', imageSrc: vanguard.webScreenshot },
    { key: 'r1-vaultx', project: vaultx, orientation: 'mobile', mockupKind: 'fintech', imageSrc: vaultx.mobileScreenshot },
    { key: 'r1-aura', project: aura, orientation: 'web', mockupKind: 'health', imageSrc: aura.webScreenshot },
    { key: 'r1-tokens', project: chronos, orientation: 'web', mockupKind: 'tokens' },
  ];

  // Row 2: Right → Left continuous edge-to-edge strip (distinct speed)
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
      className="relative py-20 lg:py-28 bg-[#0145F2] text-white overflow-hidden"
    >
      {/* Clean Editorial Section Heading */}
      <div className="site-container mb-12 sm:mb-14">
        <div className="flex items-center gap-3 font-mono-code text-xs text-white/80 mb-3">
          <span className="font-bold text-white">SHOWCASE //</span>
          <span>DESIGN GALLERY</span>
        </div>
        <h2 className="font-condensed font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase">
          DESIGN GALLERY
        </h2>
      </div>

      {/* Two Edge-to-Edge Infinite Horizontal Scrolling Rows on Electric Blue Canvas */}
      <div className="flex flex-col gap-1.5 sm:gap-2 w-full overflow-hidden">
        {/* Row 1: Automatically moves Left → Right */}
        <GalleryMarqueeRow
          items={row1Items}
          direction="right"
          speedSeconds={28}
          onSelectProject={handleSelectProject}
        />

        {/* Row 2: Automatically moves Right → Left */}
        <GalleryMarqueeRow
          items={row2Items}
          direction="left"
          speedSeconds={34}
          onSelectProject={handleSelectProject}
        />
      </div>
    </section>
  );
};
