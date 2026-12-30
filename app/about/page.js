import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileDown, Github, Linkedin } from "lucide-react";
import AcademicDetail from "../components/Academics";
import RainbowText from "../components/Rainbow";
import SectionNav, { SectionTabs } from "../components/SectionNav";
import TechnologiesKnown from "../components/TechIcons";
import Timeline from "../components/Timeline";
import { LINKS } from "../constants";
import { education, experience, leadership, problems, profile, skillGroups } from "../data/profile";
import { projects } from "../data/projects";

export const metadata = { title: "About" };

const sections = [
  { id: "about", label: "About" },
  { id: "problems", label: "Problems I solve" },
  { id: "experience", label: "Experience" },
  { id: "building", label: "What I build" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

const SECONDARY = "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-gray-200 transition-colors hover:bg-white/10";

const highlights = [
  { value: "3+ years", label: "at Jade Global" },
  { value: "20+ AI agents", label: "built for document work" },
  { value: "60% better", label: "agent accuracy with my memory framework" },
  { value: "2 awards", label: "and 2 promotions" },
];

const building = [
  { id: "lyriclock", title: "Native apps", text: "Mac, iPhone and Android apps, from a lyrics screen to a multi-account Drive client." },
  { id: "mac-apps-store", title: "Full-stack products", text: "Storefronts, payments and licensing, from the interface down to the API." },
  { id: "tripper", title: "Connected hardware", text: "ESP32 displays and smart lights that talk to a phone over Bluetooth." },
].map((item) => ({ ...item, image: projects.find((p) => p.id === item.id).image }));

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-56 md:scroll-mt-64 lg:scroll-mt-56">
      <h2 className="mb-6 text-2xl md:text-3xl font-semibold text-gray-100">{title}</h2>
      {children}
    </section>
  );
}

export default function About() {
  return (
    <ViewTransition enter={{ glide: "page-in", default: "page-in-now" }} exit="page-out" default="none">
    <div>
    <SectionTabs items={sections} />
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 md:pt-20 pb-12 md:pb-20 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
      <aside className="hidden lg:block">
        <div className="sticky top-[calc(var(--top-bar)+8rem)]">
          <SectionNav items={sections} />
        </div>
      </aside>

      <div className="space-y-16 md:space-y-20">
        <section id="about" className="scroll-mt-56 md:scroll-mt-64 lg:scroll-mt-56">
          <h1 className="text-[2rem] leading-[1.15] sm:text-4xl sm:leading-[1.15] md:text-5xl md:leading-[1.1] font-bold tracking-tight text-gray-100">
            I solve <RainbowText>business problems</RainbowText> with software and AI.
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-base md:text-lg leading-relaxed text-gray-300">
            <p>
              I&apos;m a consultant who still writes the code. Bring me a slow process, a pile of documents or systems
              that don&apos;t connect, and I&apos;ll work out what is really wrong, design the solution and build it.
            </p>
            <p>
              At Jade Global I work on Kanverse.ai, where I&apos;ve built an agentic AI platform for enterprise
              workflows. On my own I build complete products, from Mac and Android apps to payment systems and connected
              hardware.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/work" className="inline-flex items-center gap-2 rounded-full bg-white min-h-11 px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-gray-200">
              See my work <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={LINKS.resume} download className={SECONDARY}>
              <FileDown className="h-4 w-4" aria-hidden="true" /> Download resume
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
              <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
            </a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8 md:grid-cols-4">
            {highlights.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-sm text-gray-400">{label}</dt>
                <dd className="text-xl font-semibold text-gray-100">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Section id="problems" title="Problems I solve">
          <div className="grid gap-4 sm:grid-cols-2">
            {problems.map(({ title, text }) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <h3 className="text-lg font-medium text-gray-100">{title}</h3>
                <p className="mt-2 leading-relaxed text-gray-400">{text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <Timeline items={experience} />
        </Section>

        <Section id="building" title="What I build">
          <div className="grid gap-4 sm:grid-cols-3">
            {building.map(({ id, title, text, image }) => (
              <Link key={id} href="/work" className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-white/25">
                <div className="relative h-44 overflow-hidden sm:h-36">
                  <Image src={image} alt="" fill sizes="(max-width: 640px) 100vw, 280px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <h3 className="font-medium text-gray-100">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{text}</p>
                </div>
              </Link>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <TechnologiesKnown groups={skillGroups} />
        </Section>

        <Section id="education" title="Education">
          <AcademicDetail items={education} />
          <h3 className="mt-12 mb-4 text-xl font-semibold text-gray-100">Leadership at college</h3>
          <AcademicDetail items={leadership} />
        </Section>
      </div>
    </div>
    </div>
    </ViewTransition>
  );
}
