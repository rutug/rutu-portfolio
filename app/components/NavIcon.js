import React from 'react';

// Shapes from Lucide (ISC licence). pathLength="1" lets one CSS animation draw a line of any length.
const line = { pathLength: 1 };
const ICONS = {
  home: (
    <>
      <path {...line} d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path {...line} d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
    </>
  ),
  about: (
    <>
      <circle {...line} cx="12" cy="7" r="4" />
      <path {...line} d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    </>
  ),
  work: (
    <>
      <rect {...line} x="2" y="6" width="20" height="14" rx="2" />
      <path {...line} d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </>
  ),
};

/** A menu icon. When its page is open it draws itself, then fills with colour (see .nav-icon-active in globals.css). */
const NavIcon = ({ name, active, className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={`${className} ${active ? 'nav-icon-active' : ''}`}
  >
    {ICONS[name]}
  </svg>
);

export default NavIcon;
