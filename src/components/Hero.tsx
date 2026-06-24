"use client";

import Image from "next/image";
import { personalInfo } from "@/data/portfolio";

export default function Hero() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="min-h-screen flex items-center pt-20 pb-16 px-6 bg-zinc-900"
    >
      <div className="max-w-5xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="order-2 md:order-1">
            <p className="hero-tag text-sm uppercase tracking-widest text-zinc-400 mb-4">
              Hello, I&apos;m
            </p>
            <h1 className="hero-name text-4xl md:text-5xl font-bold text-white mb-3 leading-tight">
              {personalInfo.name}
            </h1>
            <h2 className="hero-sub text-lg text-zinc-400 mb-6 font-medium">
              {personalInfo.tagline}
            </h2>
            <p className="hero-desc text-zinc-300 leading-relaxed mb-8 max-w-md">
              {personalInfo.description}
            </p>
            <div className="hero-btns flex flex-wrap gap-3">
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 bg-white text-zinc-900 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-100 transition-colors"
              >
                Contact Me
              </button>
              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-zinc-600 text-zinc-300 px-5 py-2.5 rounded-full text-sm font-medium hover:border-zinc-400 hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              )}
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-zinc-600 text-zinc-300 px-5 py-2.5 rounded-full text-sm font-medium hover:border-zinc-400 hover:text-white transition-colors"
                >
                  GitHub
                </a>
              )}
              {personalInfo.instagram && (
                <a
                  href={personalInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-zinc-600 text-zinc-300 px-5 py-2.5 rounded-full text-sm font-medium hover:border-zinc-400 hover:text-white transition-colors"
                >
                  Instagram
                </a>
              )}
            </div>
          </div>

          {/* Photo */}
          <div className="hero-photo order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative w-56 h-56 md:w-72 md:h-72">
              <div className="absolute inset-0 rounded-full bg-stone-100 ring-1 ring-stone-200 overflow-hidden">
                <Image
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  fill
                  className="object-cover relative z-10"
                  priority
                />
                {/* Placeholder bila foto belum ada */}
                <div className="absolute inset-0 flex items-center justify-center text-stone-300 text-6xl select-none z-0">
                  👤
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
