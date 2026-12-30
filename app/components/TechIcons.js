import React from 'react';
import Image from 'next/image';

/** Skills in named groups. See `skillGroups` in data/profile.js. */
const TechnologiesKnown = ({ groups }) => (
  <div className="grid gap-4 sm:grid-cols-2">
    {groups.map(({ name, skills }) => (
      <div key={name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <h3 className="font-medium text-gray-200">{name}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li key={skill.name} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-200">
              {skill.icon && <Image src={skill.icon} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />}
              {skill.name}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export default TechnologiesKnown;
