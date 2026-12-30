'use client';

import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full pt-4 pb-[calc(6.5rem+env(safe-area-inset-bottom))] text-center md:pb-4">
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 text-xs text-gray-400">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          Made with
          <Heart className="w-3 h-3 text-red-500 animate-pulse" fill="currentColor" role="img" aria-label="love" />
          using
        </span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <span className="font-semibold text-blue-400">Next.js</span>
          <span aria-hidden="true">•</span>
          <span className="font-semibold text-cyan-400">Tailwind</span>
          <span aria-hidden="true">•</span>
          <span className="font-semibold text-blue-300">React</span>
          <span aria-hidden="true">•</span>
          <span className="font-semibold text-pink-300">Framer Motion</span>
        </span>
      </div>
    </footer>
  );
};

export default Footer;