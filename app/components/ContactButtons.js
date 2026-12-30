'use client';

import React, { ViewTransition } from 'react';
import { FileDown, Instagram, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const ACTIONS = [
  { label: 'Resume', name: 'Download resume', href: profile.resume, icon: FileDown, color: 'text-purple-300', download: true },
  { label: 'Email', name: 'Email me', href: `mailto:${profile.email}`, icon: Mail, color: 'text-sky-300' },
  { label: 'WhatsApp', name: 'Message me on WhatsApp', href: `https://wa.me/${profile.whatsapp}`, icon: WhatsAppIcon, color: 'text-emerald-400', target: '_blank', rel: 'noopener noreferrer' },
  profile.instagram && { label: 'Instagram', name: 'Find me on Instagram', href: `https://www.instagram.com/${profile.instagram}/`, icon: Instagram, color: 'text-pink-400', target: '_blank', rel: 'noopener noreferrer' },
].filter(Boolean);

export const LARGE_BUTTON =
  'inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-[#15151d] px-3 text-[13px] font-medium text-gray-200 transition-colors hover:border-white/30 hover:bg-[#20202b] min-[360px]:px-4 min-[360px]:text-sm md:px-5';
const LARGE_ICON =
  'inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#15151d] text-sm font-medium text-gray-200 transition-colors hover:border-white/30 hover:bg-[#20202b] sm:h-11 sm:w-auto sm:px-5';
const SMALL =
  'inline-flex h-10 min-w-9 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#15151d] text-sm font-medium text-gray-200 transition-colors hover:border-white/30 hover:bg-[#20202b] min-[360px]:min-w-10 lg:px-4';

/** The names pair each button on Home with the same one in the pinned bar, so it glides between them. */
const ContactButton = ({ action, className, labelClassName, text }) => {
  const { label, name, icon: Icon, color, ...link } = action;
  return (
    <ViewTransition name={`contact-${label.toLowerCase()}`} share="glide" default="none">
      <a {...link} aria-label={name} title={name} className={className}>
        <Icon className={`h-[18px] w-[18px] shrink-0 ${color}`} aria-hidden="true" />
        <span className={labelClassName}>{text ?? label}</span>
      </a>
    </ViewTransition>
  );
};

/** For the pinned bar: icons only, with labels on large screens. */
export const ContactBar = () => (
  <div className="flex shrink-0 gap-1 min-[360px]:gap-1.5 sm:gap-2">
    {ACTIONS.map((action) => (
      <ContactButton key={action.label} action={action} className={SMALL} labelClassName="hidden lg:inline" />
    ))}
  </div>
);

/** For Home: `children` and the resume on top, the ways to get in touch below (icons only on phones). */
export const ContactHero = ({ children }) => {
  const [resume, ...contacts] = ACTIONS;
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex justify-center gap-2 sm:gap-3">
        {children}
        <ContactButton action={resume} className={LARGE_BUTTON} text="Download Resume" />
      </div>
      <div className="flex justify-center gap-4 sm:gap-3">
        {contacts.map((action) => (
          <ContactButton key={action.label} action={action} className={LARGE_ICON} labelClassName="hidden sm:inline" />
        ))}
      </div>
    </div>
  );
};
