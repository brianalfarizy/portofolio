"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function BeyondEngineering() {
  const titleRef = useScrollReveal();
  const textRef = useScrollReveal({ delay: 100 });
  const videoRef = useScrollReveal({ delay: 200 });

  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div ref={titleRef} className="reveal mb-12">
          <p className="text-sm uppercase tracking-widest text-stone-400 mb-2">
            More Than Numbers
          </p>
          <h2 className="text-3xl font-bold text-stone-900">Beyond Engineering</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div ref={textRef} className="reveal">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-purple-50 text-purple-600 mb-4 inline-block">
              Theater
            </span>
            <h3 className="text-xl font-semibold text-stone-900 mb-3">
              From the Stage to the Lab
            </h3>
            <p className="text-stone-500 leading-relaxed">
              Before diving into industrial engineering, I spent time on stage as
              part of a theater performance in high school — an experience that
              sharpened my confidence, creativity, and ability to communicate in
              front of an audience. The performance gained significant attention
              and was watched by many viewers online.
            </p>
          </div>

          <div ref={videoRef} className="reveal rounded-2xl overflow-hidden shadow-sm border border-stone-100 aspect-video">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/A6innjS7km8"
              title="Theater Performance"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
