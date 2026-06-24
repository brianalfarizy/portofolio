"use client";

import { useState } from "react";
import Image from "next/image";
import { experiences } from "@/data/portfolio";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type Program = {
  name: string;
  description: string;
  image?: string;
};

type Experience = {
  title: string;
  organization: string;
  period: string;
  description: string;
  type: string;
  image?: string;
  programs?: Program[];
};

function ProgramModal({ exp, onClose }: { exp: Experience; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-stone-100 px-6 py-4 flex items-start justify-between rounded-t-3xl">
          <div>
            <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">Programs</p>
            <h3 className="font-semibold text-stone-900">{exp.title}</h3>
            <p className="text-sm text-stone-500">{exp.organization}</p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-700 transition-colors ml-4 mt-1">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 space-y-5">
          {exp.programs?.map((program, i) => (
            <div key={i} className="border border-stone-100 rounded-2xl overflow-hidden">
              <div className="relative h-44 bg-stone-100">
                {program.image && (
                  <Image src={program.image} alt={program.name} fill className="object-cover" />
                )}
                <div className="absolute inset-0 flex items-center justify-center text-stone-300 text-4xl z-0">🖼️</div>
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-stone-900 mb-1">{program.name}</h4>
                <p className="text-sm text-stone-500 leading-relaxed">{program.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExpCard({
  exp,
  index,
  onOpen,
  onLightbox,
}: {
  exp: Experience;
  index: number;
  onOpen: (e: Experience) => void;
  onLightbox: (img: string) => void;
}) {
  const ref = useScrollReveal({ delay: index * 100 });
  return (
    <div className={`relative flex flex-col md:flex-row gap-6 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
      <div className="absolute left-0 md:left-1/2 top-4 w-3 h-3 rounded-full bg-stone-700 ring-4 ring-stone-50 -translate-x-1 md:-translate-x-1.5 z-10" />
      <div
        ref={ref}
        className={`reveal ml-6 md:ml-0 md:w-1/2 bg-white rounded-2xl p-6 shadow-sm border border-stone-100 flex flex-col gap-3 ${
          index % 2 === 0 ? "md:pr-12" : "md:pl-12"
        } ${exp.programs ? "cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-200" : ""}`}
        onClick={() => exp.programs && onOpen(exp)}
      >
        <div className="flex items-start justify-between">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${exp.type === "work" ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"}`}>
            {exp.type === "work" ? "Work" : "Organization"}
          </span>
          <span className="text-xs text-stone-400">{exp.period}</span>
        </div>
        <div>
          <h3 className="font-semibold text-stone-900 mb-1">{exp.title}</h3>
          <p className="text-sm text-stone-500 font-medium mb-2">{exp.organization}</p>
          <p className="text-sm text-stone-600 leading-relaxed">{exp.description}</p>
        </div>
        {exp.image && (
          <div
            className="relative h-28 rounded-xl overflow-hidden bg-stone-50 border border-stone-100 cursor-zoom-in group/cert"
            onClick={(e) => { e.stopPropagation(); onLightbox(exp.image!); }}
          >
            <Image src={exp.image} alt="Certificate" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/0 group-hover/cert:bg-black/20 transition-colors flex items-center justify-center">
              <span className="opacity-0 group-hover/cert:opacity-100 transition-opacity text-white text-xs font-medium bg-black/50 px-2 py-1 rounded-full">View full</span>
            </div>
          </div>
        )}
        {exp.programs && (
          <div className="flex items-center gap-1.5 text-xs text-stone-400 mt-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            Click to see programs
          </div>
        )}
      </div>
      <div className="hidden md:block md:w-1/2" />
    </div>
  );
}

export default function Experience() {
  const [activeExp, setActiveExp] = useState<Experience | null>(null);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const titleRef = useScrollReveal();

  return (
    <section id="experience" className="py-20 px-6 bg-stone-50">
      <div className="max-w-5xl mx-auto">
        <div ref={titleRef} className="reveal mb-12">
          <p className="text-sm uppercase tracking-widest text-stone-400 mb-2">Timeline</p>
          <h2 className="text-3xl font-bold text-stone-900">Experience</h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-stone-200 md:-translate-x-px" />
          <div className="space-y-10">
            {(experiences as Experience[]).map((exp, i) => (
              <ExpCard key={i} exp={exp} index={i} onOpen={setActiveExp} onLightbox={setLightboxImg} />
            ))}
          </div>
        </div>
      </div>

      {activeExp && <ProgramModal exp={activeExp} onClose={() => setActiveExp(null)} />}

      {lightboxImg && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setLightboxImg(null)}>
          <button className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors" onClick={() => setLightboxImg(null)}>
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative w-full max-w-2xl max-h-[85vh]">
            <Image src={lightboxImg} alt="Certificate" width={900} height={700} className="object-contain w-full h-full rounded-xl" onClick={(e) => e.stopPropagation()} />
          </div>
        </div>
      )}
    </section>
  );
}
