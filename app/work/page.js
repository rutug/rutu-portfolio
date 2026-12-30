import { ViewTransition } from "react";
import ProjectGallery from "../components/ProjectGallery";
import RainbowText from "../components/Rainbow";
import { projects, categories } from "../data/projects";

export const metadata = { title: "Work" };

export default function Projects() {
  return (
    <ViewTransition enter={{ glide: "page-in", default: "page-in-now" }} exit="page-out" default="none">
    <div className="min-h-screen pt-16 md:pt-20 pb-12 md:pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-8 md:mb-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-100">
            Things I&apos;ve <RainbowText>built</RainbowText>
          </h1>
          <p className="mt-4 text-base md:text-lg text-gray-400 leading-relaxed">
            Native apps, AI tools, hardware and the backends behind them. Open any project for the details.
          </p>
        </header>
        <ProjectGallery projects={projects} categories={categories} />
      </div>
    </div>
    </ViewTransition>
  );
}
