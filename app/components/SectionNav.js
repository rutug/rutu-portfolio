'use client';

import React, { useEffect, useState } from 'react';

/** Links to the sections of a page, marking the one being read. */
const SectionNav = ({ items }) => {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = items.filter(({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= 240);
      setActive((atBottom ? items[items.length - 1] : passed[passed.length - 1] ?? items[0]).id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [items]);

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

export default SectionNav;
