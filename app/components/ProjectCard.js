"use client";

import React from 'react';
import Image from 'next/image';
import StatusBadge from './StatusBadge';
import { ArrowUpRight, CalendarDays, Clapperboard, Gauge, Lightbulb, PhoneCall, ShieldCheck } from 'lucide-react';

const ICONS = {
  clapperboard: Clapperboard,
  gauge: Gauge,
  lightbulb: Lightbulb,
  phone: PhoneCall,
  shield: ShieldCheck,
};

/** The project's screenshot, or its icon on the accent colours when there is none. */
export const ProjectCover = ({ project, sizes, className = '' }) => {
  const [from, to] = project.accent;
  const Icon = ICONS[project.icon];

  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} preview`}
        fill
        sizes={sizes}
        className={`object-cover object-top ${className}`}
      />
    );
  }

  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center ${className}`}
      style={{
        background: `radial-gradient(circle at 20% 10%, ${from}99, transparent 60%), radial-gradient(circle at 85% 95%, ${to}99, transparent 60%), #0b0b12`,
      }}
    >
      {Icon && <Icon className="w-14 h-14 text-white" strokeWidth={1.4} aria-hidden="true" />}
      {project.stat && (
        <div className="text-white">
          <div className="text-2xl font-bold">{project.stat.value}</div>
          <div className="text-xs text-white/80">{project.stat.label}</div>
        </div>
      )}
    </div>
  );
};

const ProjectCard = ({ project, large = false, onOpen }) => {
  const [from, to] = project.accent;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group relative block w-full h-full text-left rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
    >
      {/* Glow in the project's colours */}
      <span
        aria-hidden="true"
        className="absolute -inset-1 rounded-3xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-40 group-focus-visible:opacity-40"
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      />

      <span className="relative flex flex-col h-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d14] transition duration-300 group-hover:-translate-y-1 group-hover:border-white/25">
        <span className={`relative block w-full overflow-hidden ${large ? 'h-52 sm:h-56 lg:h-80' : 'h-48 sm:h-52'}`}>
          <ProjectCover
            project={project}
            sizes={large ? '(max-width: 1024px) 100vw, 640px' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px'}
            className="transition-transform duration-500 group-hover:scale-105"
          />
          <StatusBadge status={project.status} className="absolute left-3 top-3" />
        </span>

        <span className="flex flex-1 flex-col p-5">
          <span className="flex items-start justify-between gap-3">
            <span className={`font-semibold text-gray-100 ${large ? 'text-2xl' : 'text-lg'}`}>{project.title}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="w-5 h-5 mt-1 shrink-0 text-gray-500 transition duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
          <span className="mt-1 text-sm md:text-base text-gray-400 leading-relaxed">{project.tagline}</span>
          <span className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-4 text-xs text-gray-400">
            <span>{project.platforms.join(' · ')}</span>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" /> {project.timeline}
            </span>
          </span>
        </span>
      </span>
    </button>
  );
};

export default ProjectCard;
