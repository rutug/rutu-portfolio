import React from 'react';
import Image from 'next/image';
import { Award, Check } from 'lucide-react';

/** Work history: one card per company, with its roles on a line. See `experience` in data/profile.js. */
const Timeline = ({ items }) => (
  <div className="space-y-4">
    {items.map(({ company, url, logo, product, period, location, achievements, roles }) => (
      <article key={company} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
        <header className="flex items-center gap-4">
          {logo && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${company} on LinkedIn`}
              className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/20 transition hover:ring-2 hover:ring-purple-400 sm:h-16 sm:w-16"
            >
              <Image src={logo} alt="" className="h-[88%] w-[88%] object-contain" />
            </a>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-xl font-semibold text-gray-100">
                <a href={url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  {company}
                </a>
              </h3>
              <p className="text-sm text-gray-400">{[period, location].filter(Boolean).join(' · ')}</p>
            </div>
          </div>
        </header>

        {product && (
          <div className="mt-4 flex items-center gap-3 text-sm text-gray-300">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/20">
              <Image src={product.logo} alt="" className="h-full w-full object-contain" />
            </span>
            <p>
              <a href={product.url} target="_blank" rel="noopener noreferrer" className="font-medium text-purple-300 underline-offset-4 hover:underline">
                {product.name}
              </a>
              , {product.description}
            </p>
          </div>
        )}

        <ol className="mt-5">
          {roles.map((role, index) => (
            <li key={role.title} className="relative pl-7 pb-6 last:pb-0">
              {index < roles.length - 1 && (
                <span aria-hidden="true" className="absolute left-[5px] top-4 -bottom-1 w-px bg-gray-700" />
              )}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-2 h-[11px] w-[11px] rounded-full ${role.current ? 'bg-purple-400 ring-4 ring-purple-400/20' : 'border-2 border-gray-600 bg-[#0a0a0a]'}`}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h4 className="font-medium text-gray-200">{role.title}</h4>
                <p className="text-sm text-gray-400">{role.date}</p>
              </div>
              {role.award && (
                <p className="mt-2 flex items-center gap-2 text-sm text-amber-300">
                  <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {role.award}
                </p>
              )}
              {role.skills && <p className="mt-2 text-sm text-gray-400">{role.skills.join(' · ')}</p>}
            </li>
          ))}
        </ol>

        {achievements && (
          <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
            {achievements.map((text) => (
              <li key={text} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        )}
      </article>
    ))}
  </div>
);

export default Timeline;
