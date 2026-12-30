"use client";

import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Code2, ExternalLink, X } from 'lucide-react';
import { ProjectCover } from './ProjectCard';
import StatusBadge from './StatusBadge';
import { useClientValue } from './useClientValue';

const LINK = 'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-colors duration-200';

const Dialog = ({ project, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      // Keep focus inside the dialog
      const items = dialogRef.current.querySelectorAll('button, a[href]');
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKeyDown);
      opener?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        tabIndex={-1}
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-[85%] sm:w-full max-w-3xl max-h-[76.5dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d14] shadow-2xl focus:outline-none"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 p-3 rounded-full text-white bg-black/60 hover:bg-black/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          <div className="relative h-40 sm:h-80 md:h-96 max-h-[45dvh] overflow-hidden">
            <ProjectCover project={project} sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <div className="p-5 sm:p-8 space-y-6">
            <div>
              <StatusBadge status={project.status} className="mb-3" />
              <p className="text-sm text-gray-400">{[project.timeline, ...project.platforms].join(' · ')}</p>
              <h2 id="project-title" className="mt-1 text-2xl sm:text-4xl font-bold text-gray-100">{project.title}</h2>
            </div>

            <p className="text-gray-300 leading-relaxed">{project.description}</p>

            {project.highlights.length > 0 && (
              <ul className="space-y-2.5">
                {project.highlights.map((text) => (
                  <li key={text} className="flex gap-3 text-gray-300">
                    <Check className="w-5 h-5 mt-0.5 shrink-0" style={{ color: project.accent[0] }} aria-hidden="true" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1.5 text-sm rounded-full border border-white/10 bg-white/5 text-gray-200">
                  {tech}
                </span>
              ))}
            </div>

            {project.basedOn && (
              <p className="text-sm text-gray-400">
                Built on the open-source project{' '}
                <a href={project.basedOn.url} target="_blank" rel="noopener noreferrer" className="text-gray-200 underline underline-offset-4 hover:text-white">
                  {project.basedOn.name}
                </a>
              </p>
            )}

            {(project.demoUrl || project.repoUrl) && (
              <div className="flex flex-wrap gap-3">
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={`${LINK} w-full sm:w-auto bg-white text-black hover:bg-gray-200`}>
                    {project.demoLabel || 'View demo'} <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={`${LINK} w-full sm:w-auto text-gray-200 border border-white/15 bg-white/5 hover:bg-white/10`}>
                    <Code2 className="w-4 h-4" aria-hidden="true" /> Source code
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  const mounted = useClientValue(() => true, false);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && <Dialog key={project.id} project={project} onClose={onClose} />}
    </AnimatePresence>,
    document.body
  );
};

export default ProjectModal;
