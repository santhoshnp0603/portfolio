import React from 'react';
import type { ProjectDetail } from '../data/projectsData';
import { ProjectMockup } from './ProjectMockup';

export interface MarqueeThumbnailItem {
  key: string;
  project: ProjectDetail;
  variant: 'primary' | 'editorial' | 'tokens' | 'wireframe';
}

interface MarqueeRowProps {
  items: MarqueeThumbnailItem[];
  direction: 'left' | 'right';
  speedSeconds: number;
  activeProjectId: string;
  isPaused: boolean;
  onSelectProject: (project: ProjectDetail) => void;
}

const isRealImageSrc = (src?: string): boolean => {
  if (!src) return false;
  return src.startsWith('http') || src.startsWith('/') || src.startsWith('data:');
};

/**
 * Reusable horizontal infinite marquee row for background project thumbnails.
 * Preserves original project artwork colors while integrating cleanly into #EDF1F5.
 */
export const MarqueeRow: React.FC<MarqueeRowProps> = ({
  items,
  direction,
  speedSeconds,
  activeProjectId,
  isPaused,
  onSelectProject,
}) => {
  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  const renderThumbList = (prefix: string, ariaHidden?: boolean) => (
    <div
      className="flex items-center gap-3 sm:gap-4 lg:gap-5 pr-3 sm:pr-4 lg:pr-5"
      aria-hidden={ariaHidden}
    >
      {items.map((item) => {
        const isActive = item.project.id === activeProjectId;
        const shortName = item.project.title.split('—')[0].trim();

        return (
          <button
            key={`${prefix}-${item.key}`}
            type="button"
            onClick={() => onSelectProject(item.project)}
            tabIndex={ariaHidden ? -1 : 0}
            aria-label={`Preview ${shortName}`}
            className={`group relative w-[168px] h-[110px] sm:w-[224px] sm:h-[144px] lg:w-[272px] lg:h-[174px] rounded-xl sm:rounded-2xl overflow-hidden border bg-white shrink-0 text-left cursor-pointer transition-all duration-500 ${
              isActive
                ? 'opacity-95 blur-0 border-[#0145F2] shadow-[0_10px_28px_rgba(1,69,242,0.14)]'
                : 'opacity-50 blur-[1.2px] border-[#D5DDE8] hover:opacity-90 hover:blur-0 hover:border-[#0145F2]/50'
            }`}
          >
            {/* Thumbnail Artwork (original colors preserved) */}
            <div className="w-full h-full pointer-events-none overflow-hidden">
              {renderThumbnailVisual(item)}
            </div>

            {/* Subtle Canvas Cloud veil on inactive items */}
            <div
              className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
                isActive ? 'bg-transparent' : 'bg-[#EDF1F5]/35 group-hover:bg-transparent'
              }`}
            />

            {/* Clean Bottom Project Label */}
            <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-white/95 border-t border-[#D5DDE8] flex items-center justify-between">
              <span className="font-mono-code text-[9px] sm:text-[10px] font-semibold text-[#171B24] truncate">
                {shortName}
              </span>
              <span
                className={`font-mono-code text-[8px] uppercase px-1.5 py-0.5 rounded ${
                  isActive
                    ? 'bg-[#0145F2] text-white font-bold'
                    : 'bg-[#EDF1F5] text-[#64748B]'
                }`}
              >
                {item.project.platformType}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="relative w-full overflow-hidden">
      <div
        className={`${trackClass} ${isPaused ? 'is-paused' : ''}`}
        style={{ '--marquee-speed': `${speedSeconds}s` } as React.CSSProperties}
      >
        {renderThumbList('set1')}
        {renderThumbList('set2', true)}
      </div>
    </div>
  );
};

/**
 * Renders scaled high-fidelity visual artwork inside each background thumbnail.
 */
function renderThumbnailVisual(item: MarqueeThumbnailItem) {
  const { project, variant } = item;
  const shortName = project.title.split('—')[0].trim().toUpperCase();

  if (variant === 'primary' && isRealImageSrc(project.previewImage)) {
    return (
      <img
        src={project.previewImage}
        alt={shortName}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    );
  }

  if (variant === 'editorial') {
    return (
      <div className="relative w-full h-full p-3.5 sm:p-4 flex flex-col justify-between bg-[#F7F9FC]">
        <span className="font-mono-code text-[8px] sm:text-[9px] text-[#64748B] relative z-10">
          {project.number} // {project.category.toUpperCase()}
        </span>
        <div className="relative z-10 pb-5">
          <div className="font-condensed font-black text-lg sm:text-2xl tracking-tight text-[#0145F2] leading-none truncate uppercase">
            {shortName}
          </div>
          <div className="font-mono-code text-[9px] sm:text-[10px] mt-1 font-bold text-[#171B24] truncate">
            {project.impactMetrics[0]?.value} {project.impactMetrics[0]?.label}
          </div>
        </div>
      </div>
    );
  }

  const mockupKind =
    variant === 'tokens'
      ? 'tokens'
      : variant === 'wireframe'
        ? 'wireframe'
        : project.mockupType;

  return (
    <div className="w-[200%] h-[200%] origin-top-left scale-50">
      <ProjectMockup type={mockupKind} accentColor={project.accentColor} />
    </div>
  );
}
