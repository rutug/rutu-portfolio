'use client';

import React, { useEffect, useState } from 'react';
import RainbowText from './Rainbow';
import { useClientValue } from './useClientValue';

const TYPE_MS = 65;
const ERASE_MS = 32;
const HOLD_MS = 1900;

// The name and first line are typed once per visit, not each time Home is opened.
let introPlayed = false;

const Caret = () => (
  <span aria-hidden="true" className="relative">
    <span className="typing-caret absolute left-0.5 top-[0.15em] h-[1em] w-0.5 rounded-full bg-purple-400" />
  </span>
);

/** Text with the first `count` letters showing. The rest keeps its space, so nothing moves while typing. */
const Typed = ({ text, count, caret }) => (
  <>
    {text.slice(0, count)}
    {caret && <Caret />}
    <span className="invisible">{text.slice(count)}</span>
  </>
);

/** Types the name and lead-in once, then types and erases each phrase in a loop. */
const TypingIntro = ({ name, lead, phrases }) => {
  const still = useClientValue(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, false);
  const total = name.length + lead.length;
  const [typed, setTyped] = useState(() => (introPlayed ? total : 0));
  const [phrase, setPhrase] = useState({ index: 0, count: 0 });

  useEffect(() => {
    if (still) return;
    let timer;
    let stopped = false;
    const wait = (ms) => new Promise((resolve) => { timer = setTimeout(resolve, ms); });

    const play = async () => {
      if (!introPlayed) {
        await wait(350);
        for (let n = 1; n <= total && !stopped; n += 1) {
          setTyped(n);
          await wait(n === name.length ? 300 : TYPE_MS);
        }
        introPlayed = !stopped;
      }
      for (let index = 0; !stopped; index = (index + 1) % phrases.length) {
        const { length } = phrases[index];
        for (let count = 1; count <= length && !stopped; count += 1) {
          setPhrase({ index, count });
          await wait(TYPE_MS);
        }
        await wait(HOLD_MS);
        for (let count = length - 1; count >= 0 && !stopped; count -= 1) {
          setPhrase({ index, count });
          await wait(ERASE_MS);
        }
        await wait(250);
      }
    };
    play();

    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [still, name, total, phrases]);

  const shown = still ? total : typed;
  const nameCount = Math.min(shown, name.length);
  const leadCount = shown - nameCount;
  const phraseText = still ? phrases[0] : phrases[phrase.index].slice(0, phrase.count);

  return (
    <div className="text-center">
      {/* The full text for screen readers and search engines */}
      <h1 className="sr-only">{name}</h1>
      <p className="sr-only">{`${lead} ${phrases[0]}`}</p>

      <div aria-hidden="true">
        <div className="text-[clamp(2.25rem,8vw,4.5rem)] font-bold leading-tight text-white">
          <Typed text={name} count={nameCount} caret={!still && nameCount < name.length} />
        </div>
        <div className="text-lg text-gray-400 md:text-xl">
          <Typed text={lead} count={leadCount} caret={!still && nameCount === name.length && shown < total} />
          <span className="block whitespace-nowrap">
            <RainbowText>{phraseText || '\u200b'}</RainbowText>
            {!still && shown === total && <Caret />}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TypingIntro;
