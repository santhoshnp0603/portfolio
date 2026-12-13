import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, CheckCircle2, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface ExperienceItem {
  id: string;
  type: 'work' | 'education';
  role: string;
  company: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  shortDesc: string;
  responsibilities: string[];
  skills: string[];
}

export const ExperienceSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('exp-1');

  const timelineData: ExperienceItem[] = [
    {
      id: 'exp-1',
      type: 'work',
      role: 'UI/UX & Product Designer',
      company: 'HyperScale Systems',
      period: '2024 — Present',
      location: 'Bengaluru, India (Hybrid)',
      isCurrent: true,
      shortDesc:
        'Spearheading core UI/UX design, interactive SaaS dashboards, and multi-brand design system governance for high-growth tech platforms.',
      responsibilities: [
        'Architected an atomic Figma token system covering 160+ components, accelerating sprint delivery velocity by 2.8x.',
        'Redesigned core telemetry and analytics screens, driving an average 24% increase in user task completion speed.',
        'Collaborated closely with front-end engineers to implement pixel-perfect Tailwind CSS components and motion curves.',
        'Organized weekly usability feedback sessions and synthetic cognitive walkthroughs with active beta users.',
      ],
      skills: ['Design Systems', 'Figma Tokens', 'SaaS Dashboards', 'User Testing', 'Micro-interactions'],
    },
    {
      id: 'exp-2',
      type: 'work',
      role: 'Associate UI/UX & Interaction Designer',
      company: 'Kinetic Digital Global',
      period: '2023 — 2024',
      location: 'Remote / India',
      shortDesc:
        'Crafted user-centric mobile applications, responsive web interfaces, and fluid micro-interaction specifications for international client projects.',
      responsibilities: [
        'Designed end-to-end user flows for 6 mobile apps (iOS & Android) across healthcare, edtech, and modern fintech.',
        'Created interactive high-fidelity prototypes in Framer and Figma, securing client stakeholder sign-offs in initial reviews.',
        'Audited interface accessibility against WCAG 2.1 AA standards across contrast, tap target sizing, and keyboard navigation.',
      ],
      skills: ['Mobile App Design', 'Framer Prototyping', 'WCAG Accessibility', 'Wireframing', 'User Flows'],
    },
    {
      id: 'exp-3',
      type: 'work',
      role: 'UI/UX Design Intern & Freelance Designer',
      company: 'Studio Mono & Global Founders',
      period: '2022 — 2023',
      location: 'India & Remote',
      shortDesc:
        'Delivered brand guidelines, responsive landing page designs, and rapid MVP wireframes for early-stage startup ventures.',
      responsibilities: [
        'Designed high-converting landing pages and Webflow prototypes with custom CSS and smooth scroll animations.',
        'Conducted competitor UI benchmark studies and user interview syntheses for 4 0-to-1 startup incubations.',
        'Established component style guides, icon libraries, and visual hierarchy standards for web products.',
      ],
      skills: ['Landing Page Design', 'Webflow', 'Visual Hierarchy', 'Rapid Prototyping', 'User Research'],
    },
    {
      id: 'exp-4',
      type: 'education',
      role: 'Bachelor of Design (B.Des) in Interaction & Digital Media',
      company: 'National Institute of Design & Technology',
      period: '2019 — 2023',
      location: 'India',
      shortDesc:
        'Four-year comprehensive design degree focusing on cognitive psychology, user experience architecture, spatial ergonomics, and visual design.',
      responsibilities: [
        'Graduated with First Class Honors and Academic Excellence Award in Interaction Design.',
        'Completed capstone research project on "Micro-Interactions and Cognitive Load in Mobile Financial Apps".',
        'Led student design workshops on design thinking, typography, and interactive prototyping.',
      ],
      skills: ['Interaction Design', 'Cognitive Psychology', 'Information Architecture', 'Design Thinking'],
    },
  ];

  const toggleExpand = (id: string) => {
    soundFx.playClick();
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="experience"
      className="relative py-24 lg:py-36 bg-[#EDF1F5] bg-noise bg-grid-pattern text-[#171B24] border-t border-[#D5DDE8]"
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 font-mono-code text-xs text-[#64748B] mb-4">
            <span className="text-[#0145F2] font-bold">05 //</span>
            <span>PROFESSIONAL TIMELINE</span>
          </div>
          <h2 className="font-condensed font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#0145F2] uppercase">
            MY JOURNEY SO FAR
          </h2>
          {/* <p className="font-sans-main text-base sm:text-lg text-[#64748B] max-w-xl mt-3">
            A chronological timeline of roles, milestones, and high-impact design leadership.
          </p> */}
        </div>

        {/* Modern Vertical Timeline */}
        <div className="relative border-l-2 border-[#D5DDE8] pl-6 sm:pl-10 ml-3 sm:ml-6 space-y-10">
          {timelineData.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative group"
              >
                {/* Timeline Dot Indicator */}
                <div
                  className={`absolute -left-[33px] sm:-left-[49px] top-6 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                    item.isCurrent
                      ? 'bg-[#0145F2] border-[#0145F2]'
                      : 'bg-white border-[#B8C4D4] group-hover:border-[#0145F2]'
                  }`}
                >
                  {item.isCurrent && (
                    <span className="absolute -inset-1.5 rounded-full bg-[#0145F2]/25 animate-ping" />
                  )}
                </div>

                {/* Timeline Card */}
                <div
                  onClick={() => toggleExpand(item.id)}
                  className={`p-6 sm:p-8 rounded-2xl bg-white border transition-all duration-300 cursor-pointer ${
                    isExpanded
                      ? 'border-[#0145F2] shadow-[0_12px_32px_rgba(1,69,242,0.08)]'
                      : 'border-[#D5DDE8] hover:border-[#0145F2]/50 hover:shadow-sm'
                  }`}
                >
                  {/* Top Bar: Role & Period */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {item.type === 'education' ? (
                          <GraduationCap className="w-4 h-4 text-[#0145F2]" />
                        ) : (
                          <Briefcase className="w-4 h-4 text-[#0145F2]" />
                        )}
                        <span className="font-mono-code text-xs text-[#0145F2] font-semibold">
                          {item.company}
                        </span>
                        {item.isCurrent && (
                          <span className="text-[10px] font-mono-code bg-[#0145F2] text-white px-2.5 py-0.5 rounded-full font-bold">
                            CURRENT ROLE
                          </span>
                        )}
                      </div>
                      <h3 className="font-condensed font-bold text-2xl sm:text-3xl uppercase tracking-tight text-[#171B24] group-hover:text-[#0145F2] transition-colors">
                        {item.role}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 font-mono-code text-xs text-[#64748B]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#0145F2]" />
                        <span>{item.period}</span>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-[#EDF1F5] border border-[#D5DDE8] flex items-center justify-center text-[#64748B] group-hover:text-[#0145F2] group-hover:border-[#0145F2]/40 transition-colors">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  {/* Short Summary */}
                  <p className="font-sans-main text-sm sm:text-base text-[#64748B] leading-relaxed mb-4">
                    {item.shortDesc}
                  </p>

                  {/* Expandable Key Responsibilities */}
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                      className="pt-4 border-t border-[#D5DDE8] space-y-4"
                    >
                      <span className="font-mono-code text-xs text-[#0145F2] block font-semibold uppercase">
                        // KEY RESPONSIBILITIES &amp; DELIVERABLES
                      </span>
                      <ul className="space-y-2.5">
                        {item.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#171B24]">
                            <CheckCircle2 className="w-4 h-4 text-[#0145F2] shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skills Chips */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {item.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-md bg-[#EDF1F5] border border-[#D5DDE8] font-mono-code text-[11px] text-[#171B24]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
