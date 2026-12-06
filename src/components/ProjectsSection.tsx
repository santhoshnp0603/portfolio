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

        {/* 3-Column Desktop, 2-Column Tablet, 1-Column Mobile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {allProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              onClick={() => handleProjectClick(project)}
              data-cursor-project="VIEW CASE"
              className="group cursor-pointer flex flex-col"
            >
              {/* Large Portrait-Oriented Project Thumbnail — preserves original project UI colors */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-white border border-[#D5DDE8] transition-all duration-500 group-hover:border-[#0145F2] group-hover:shadow-[0_18px_40px_rgba(1,69,242,0.12)]">
                <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                  <ProjectMockup type={project.mockupType} accentColor={project.accentColor} />
                </div>
              </div>

              {/* Only Project Name Directly Below Image */}
              <div className="mt-5">
                <h3 className="font-condensed font-bold text-2xl sm:text-3xl text-[#171B24] group-hover:text-[#0145F2] transition-colors duration-300 tracking-tight leading-snug uppercase">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
