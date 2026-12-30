'use client';

import React, { useEffect, useRef, useState } from 'react';

/** The id of the section being read. */
const useActiveSection = (items) => {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      // A little below where a section's top lands when its link is used (scroll-mt in about/page.js)
      const passed = items.filter(({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= 270);
      setActive((atBottom ? items[items.length - 1] : passed[passed.length - 1] ?? items[0]).id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [items]);

  return active;
};

/** Links to the sections of a page, marking the one being read. A list at the side, for large screens. */
const SectionNav = ({ items }) => {
  const active = useActiveSection(items);

  return (
    <nav aria-label="On this page" className="flex flex-col gap-1">
      {items.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? 'true' : undefined}
          className={`group flex items-center gap-3 py-1.5 text-sm transition-colors ${active === id ? 'text-white' : 'text-gray-400 hover:text-gray-200'}`}
        >
          <span className={`h-px transition-all duration-300 ${active === id ? 'w-10 bg-purple-400' : 'w-5 bg-gray-600 group-hover:w-8'}`} />
          {label}
        </a>
      ))}
    </nav>
  );
};

/** The same links as a row of tabs, pinned under the profile bar on phones and tablets. An underline slides to the current one. */
export const SectionTabs = ({ items }) => {
  const active = useActiveSection(items);
  const rowRef = useRef(null);
  const underlineRef = useRef(null);

  useEffect(() => {
    const row = rowRef.current;
    const underline = underlineRef.current;
    const tab = row.querySelector('[aria-current]');

    const placeUnderline = () => {
      underline.style.width = `${tab.offsetWidth}px`;
      underline.style.transform = `translateX(${tab.offsetLeft}px)`;
    };
    placeUnderline();

    // Keep the current tab in view
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollTo({
      left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: still ? 'auto' : 'smooth',
    });

    // Tabs change width when the font loads or the screen turns
    const observer = new ResizeObserver(placeUnderline);
    observer.observe(row);
    observer.observe(tab);
    return () => observer.disconnect();
  }, [active]);

  return (
    <nav aria-label="On this page" className="section-tabs lg:hidden">
      <div ref={rowRef} className="section-tabs-row relative mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4 sm:px-6">
        {items.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? 'true' : undefined}
            className={`flex h-11 shrink-0 items-center whitespace-nowrap text-sm font-medium transition-colors ${active === id ? 'text-white' : 'text-gray-400'}`}
          >
            {label}
          </a>
        ))}
        <span
          ref={underlineRef}
          aria-hidden="true"
          className="absolute bottom-1 left-0 h-0.5 rounded-full bg-purple-400 transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
        />
      </div>
    </nav>
  );
};

export default SectionNav;
