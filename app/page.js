import { ViewTransition } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import avatar from "./Logos/avatar.gif"
import { User } from 'lucide-react';
import TypingIntro from './components/TypingIntro';
import { intro, profile } from './data/profile';
import { ContactHero, LARGE_BUTTON } from './components/ContactButtons';

export default function Home() { 

  const avatar = getAvatar();

  return (
    <ViewTransition enter={{ glide: "page-in", default: "page-in-now" }} exit="page-out" default="none">
      <div className="flex-1 flex flex-col items-center justify-center gap-6 md:gap-12 px-4 pt-16 pb-4 md:pt-20">
        {avatar}

        <TypingIntro name={profile.name} lead={intro.lead} phrases={intro.phrases} />

        <ContactHero>
          <Link href="/about" transitionTypes={['glide']} className={LARGE_BUTTON}>
            <User className="h-[18px] w-[18px]" aria-hidden="true" />
            About Me
          </Link>
        </ContactHero>
      </div>
    </ViewTransition>
  );
}

function getAvatar(){
  return(
    <div className="w-full flex justify-center">
      <div className="relative w-[clamp(110px,24dvh,170px)] h-[clamp(110px,24dvh,170px)] sm:w-[200px] sm:h-[200px] md:w-[250px] md:h-[250px]">
        <ViewTransition name="avatar" share="glide" default="none">
          <Image
            src={avatar}
            alt="Rutwek Hirwe"
            fill
            className="object-contain"
            priority
            unoptimized
          />
        </ViewTransition>
      </div>
    </div>
  )
}
