import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { ProjectDetail } from '../data/projectsData';
import { allProjects } from '../data/projectsData';
import { ProjectMockup } from './ProjectMockup';
import { soundFx } from '../utils/sound';

interface ProjectsSectionProps {
  onSelectProject?: (project: ProjectDetail) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = () => {
  const navigate = useNavigate();

  const handleProjectClick = (project: ProjectDetail) => {
    soundFx.playClick();
    navigate(`/projects/${project.slug}`);
  };

  return (
    <section
      id="projects"
      className="relative py-24 lg:py-36 bg-[#EDF1F5] bg-noise bg-grid-pattern text-[#171B24] border-t border-[#D5DDE8]"
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="mb-14 sm:mb-18">
          <div className="flex items-center gap-3 font-mono-code text-xs text-[#64748B] mb-3">
            <span className="text-[#0145F2] font-bold">03 //</span>
            <span>FEATURED SHOWCASE</span>
          </div>
          <h2 className="font-condensed font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#0145F2] uppercase">
            SELECTED WORKS
          </h2>
        </div>

        {/* 2-Column Editorial Showcase Grid (Landscape 16:10 cards with bottom-left pills) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 sm:gap-y-14">
          {allProjects.map((project, idx) => {
            const isLeftCol = idx % 2 === 0;
            const tags = [
              project.role,
              project.category,
              project.platformType === 'mobile' ? 'iOS & Android' : project.year,
            ];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                onClick={() => handleProjectClick(project)}
                data-cursor-project="VIEW CASE"
                className="group cursor-pointer flex flex-col"
              >
                {/* Landscape Showcase Stage (preserves original project UI colors) */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#D5DDE8] bg-[#0B0D12] transition-all duration-500 group-hover:border-[#0145F2] group-hover:shadow-[0_22px_50px_rgba(1,69,242,0.16)]">
                  {/* Subtle Studio Stage Texture */}
                  {isLeftCol ? (
                    <div
                      className="absolute inset-0 opacity-75 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 55% 42%, ${project.accentColor}26 0%, #090C14 68%)`,
                      }}
                    />
                  ) : (
                    <div
                      className="absolute inset-0 opacity-60 pointer-events-none"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(-35deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 18px)',
                        backgroundColor: '#0A0A0C',
                      }}
                    />
                  )}

                  {/* Angled Device Mockup Presentation */}
                  <div className="relative w-full h-full flex items-center justify-center p-6 sm:p-8 lg:p-10">
                    {project.platformType === 'mobile' ? (
                      /* Sleek Angled Dual/Single Mobile Frame */
                      <div
                        className={`relative h-[94%] aspect-[9/17.5] rounded-[24px] sm:rounded-[28px] bg-[#16181E] border-[3px] border-white/20 p-1.5 shadow-[0_28px_60px_rgba(0,0,0,0.75)] transition-transform duration-700 ease-out ${
                          isLeftCol
                            ? '-rotate-6 group-hover:-rotate-2 group-hover:scale-[1.04]'
                            : 'rotate-6 group-hover:rotate-2 group-hover:scale-[1.04]'
                        }`}
                      >
                        <div className="w-full h-full rounded-[18px] sm:rounded-[22px] overflow-hidden bg-[#0A0A0D]">
                          <div className="w-[180%] h-[180%] origin-top-left scale-[0.556]">
                            <ProjectMockup type={project.mockupType} accentColor={project.accentColor} />
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Sleek Angled Tablet / Workstation Display Frame */
                      <div
                        className={`relative w-[84%] sm:w-[82%] aspect-[16/10] rounded-xl sm:rounded-2xl bg-[#16181E] border-[3px] border-white/15 p-1.5 shadow-[0_28px_60px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-out ${
                          isLeftCol
                            ? '-rotate-3 group-hover:rotate-0 group-hover:scale-[1.04]'
                            : 'rotate-3 group-hover:rotate-0 group-hover:scale-[1.04]'
                        }`}
                      >
                        <div className="w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-[#0A0A0D]">
                          <div className="w-[140%] h-[140%] origin-top-left scale-[0.715]">
                            <ProjectMockup type={project.mockupType} accentColor={project.accentColor} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Subtle Bottom Gradient Scrim for Pill Readability */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/35 to-transparent z-10" />

                  {/* Bottom-Left Floating Pill Tags */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 z-20 flex flex-wrap items-center gap-1.5 sm:gap-2">
                    {tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-md border border-white/15 font-mono-code text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/95"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bold Project Title Directly Below Image */}
                <div className="mt-4">
                  <h3 className="font-condensed font-extrabold text-2xl sm:text-3xl lg:text-[2rem] text-[#171B24] group-hover:text-[#0145F2] transition-colors duration-300 tracking-tight leading-tight uppercase">
                    {project.title.split('—')[0].trim()}
                  </h3>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
