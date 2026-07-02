"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { projects } from "@/data/portfolio";

function ProjectCard({ project, delay }: { project: typeof projects[0]; delay: number }) {
  const ref = useScrollReveal({ delay });
  return (
    <div
      ref={ref}
      className="reveal group bg-white border border-stone-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col"
    >
      <div className="relative h-44 bg-stone-100 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300 relative z-10"
        />
        <div className="absolute inset-0 flex items-center justify-center text-stone-300 text-4xl z-0">
          🗂️
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        {"subtitle" in project && project.subtitle && (
          <span className="text-xs font-medium text-purple-600 uppercase tracking-wide mb-1">
            {project.subtitle}
          </span>
        )}
        <div className="flex items-start justify-between mb-2 gap-2">
          <h3 className="font-semibold text-stone-900 leading-snug">{project.title}</h3>
          {project.status && (
            <span className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${
              project.status === "Completed"
                ? "bg-emerald-50 text-emerald-600"
                : "bg-amber-50 text-amber-600"
            }`}>
              {project.status}
            </span>
          )}
        </div>
        <p className="text-sm text-stone-500 leading-relaxed mb-4 flex-1">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs bg-stone-100 text-stone-600 px-2.5 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-stone-700 hover:text-stone-900 transition-colors inline-flex items-center gap-1"
          >
            View Project →
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const titleRef = useScrollReveal();

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div ref={titleRef} className="reveal mb-12">
          <p className="text-sm uppercase tracking-widest text-stone-400 mb-2">
            Portfolio
          </p>
          <h2 className="text-3xl font-bold text-stone-900">Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
