'use client';

import React, { ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { ContactBar } from './ContactButtons';
import avatar from '../Logos/avatar.gif';

/** Stays at the top of every page except Home, which shows the same avatar and buttons full size. */
const ProfileBar = () => {
  if (usePathname() === '/') return null;

  return (
    <div className="profile-bar z-40">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:gap-4 sm:px-6 md:h-20">
        <Link
          href="/"
          transitionTypes={['glide']}
          aria-label="Back to the home page"
          className="shrink-0 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
        >
          <ViewTransition name="avatar" share="glide" default="none">
            <Image src={avatar} alt="" width={64} height={64} unoptimized priority className="h-12 w-12 object-contain md:h-16 md:w-16" />
          </ViewTransition>
        </Link>
        <ViewTransition enter="page-in" exit="page-out" default="none">
          <div className="min-w-0">
            <p className="text-sm font-semibold leading-tight text-gray-100 min-[390px]:text-base md:text-lg">{profile.name}</p>
            <p className="mt-0.5 hidden items-center gap-3 text-xs leading-tight text-gray-400 min-[390px]:flex md:text-sm">
              <span>{profile.role}</span>
              <span className="hidden shrink-0 items-center gap-1 sm:flex">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {profile.location}
              </span>
            </p>
          </div>
        </ViewTransition>

        <div className="ml-auto">
          <ContactBar />
        </div>
      </div>
    </div>
  );
};

export default ProfileBar;
