import { ViewTransition } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import RevealFx from "./components/RevealFx";
import avatar from "./Logos/avatar.gif"
import { User } from 'lucide-react';
import RainbowText from './components/Rainbow';
import { ContactHero, LARGE_BUTTON } from './components/ContactButtons';

export default function Home() { 

  const info = headerIntro();
  const avatar = getAvatar();

  return (
    <ViewTransition enter={{ glide: "page-in", default: "page-in-now" }} exit="page-out" default="none">
      <div className="flex-1 flex flex-col items-center justify-center gap-6 md:gap-12 px-4 pt-16 pb-4 md:pt-20">
        {/* The avatar and contact buttons sit outside RevealFx, so they are visible when they glide back from another page */}
        {avatar}

        <RevealFx>
          <div className="text-center">{info}</div>
        </RevealFx>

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

function headerIntro(){
  return(
    <div className="space-y-0">
      <div className="text-[clamp(2.25rem,8vw,4.5rem)] leading-tight font-bold text-gray-900 dark:text-white">
        Rutwek Hirwe 
      </div>
      <div className="text-lg md:text-xl text-gray-600 dark:text-gray-400">
        Software developer and consultant who
        <span className="block"><RainbowText>solves business problems</RainbowText></span>
      </div>
    </div>
  )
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
