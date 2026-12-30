import React from 'react';

/** Rows of a title, where it was, and when. */
const AcademicDetail = ({ items }) => (
  <ul className="divide-y divide-white/10 border-y border-white/10">
    {items.map(({ title, subtitle, date }) => (
      <li key={title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <div>
          <p className="font-medium text-gray-200">{title}</p>
          <p className="mt-0.5 text-sm text-gray-400">{subtitle}</p>
        </div>
        <p className="shrink-0 text-sm text-gray-400">{date}</p>
      </li>
    ))}
  </ul>
);

export default AcademicDetail;
