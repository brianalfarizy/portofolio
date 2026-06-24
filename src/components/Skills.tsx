"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { skills } from "@/data/portfolio";

function SkillCard({ category, items, delay }: { category: string; items: string[]; delay: number }) {
  const ref = useScrollReveal({ delay });
  return (
    <div ref={ref} className="reveal bg-white rounded-2xl p-6 border border-stone-100 shadow-sm">
      <h3 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-4">
        {category}
      </h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-stone-700">
            <span className="w-1.5 h-1.5 rounded-full bg-stone-400 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  const titleRef = useScrollReveal();

  return (
    <section id="skills" className="py-20 px-6 bg-stone-50">
      <div className="max-w-5xl mx-auto">
        <div ref={titleRef} className="reveal mb-12">
          <p className="text-sm uppercase tracking-widest text-stone-400 mb-2">
            Capabilities
          </p>
          <h2 className="text-3xl font-bold text-stone-900">Skills</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group, i) => (
            <SkillCard
              key={group.category}
              category={group.category}
              items={group.items}
              delay={i * 80}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
