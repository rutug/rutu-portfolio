"use client";

import React, { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const ALL = 'All';

// Shown on phones, so every filter fits in one row.
const SHORT = { 'AI & Security': 'AI', 'Hardware & IoT': 'Hardware', 'Web & Backend': 'Web' };

const ProjectGallery = ({ projects, categories }) => {
  const [filter, setFilter] = useState(ALL);
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  const count = (name) => (name === ALL ? projects.length : projects.filter((p) => p.category === name).length);
  const shown = projects.filter((p) => filter === ALL || p.category === filter);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex gap-1.5 sm:gap-2 mb-8" role="group" aria-label="Filter projects">
        {[ALL, ...categories].map((name) => (
          <button
            key={name}
            onClick={() => setFilter(name)}
            aria-pressed={filter === name}
            aria-label={`${name}, ${count(name)} projects`}
            className={`min-h-9 whitespace-nowrap rounded-full border px-2.5 text-xs min-[390px]:px-3 sm:px-4 sm:text-sm transition-colors duration-200
              ${filter === name
                ? 'bg-white text-black border-white font-medium'
                : 'text-gray-300 border-gray-700/60 bg-white/5 hover:bg-white/10'
              }`}
          >
            <span className="sm:hidden">{SHORT[name] ?? name}</span>
            <span className="hidden sm:inline">{name}</span>{' '}
            <span className={`hidden min-[360px]:inline ${filter === name ? 'text-gray-600' : 'text-gray-500'}`}>{count(name)}</span>
          </button>
        ))}
      </div>

      {/* Featured cards take half the row, the others a third */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project) => {
            const large = filter === ALL && project.featured;
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className={large ? 'lg:col-span-3' : 'lg:col-span-2'}
              >
                <ProjectCard project={project} large={large} onOpen={() => setSelected(project)} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <ProjectModal project={selected} onClose={close} />
    </MotionConfig>
  );
};

export default ProjectGallery;
