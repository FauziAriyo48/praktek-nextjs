import { experiences } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-24">
      <Reveal>
        <p className="text-sky-400 text-sm tracking-widest uppercase mb-2">
          Work History
        </p>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gradient mb-10">
          Experience
        </h2>
      </Reveal>

      <div className="space-y-6">
        {experiences.map((exp, i) => (
          <Reveal key={exp.role} delay={i * 0.12}>
            <div className="glass glass-hover rounded-3xl p-7">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                <h3 className="text-xl font-semibold">{exp.role}</h3>
                <span className="text-xs md:text-sm text-sky-300 glass rounded-full px-3 py-1 w-fit">
                  {exp.period}
                </span>
              </div>
              <p className="text-white/80 font-medium">{exp.company}</p>
              <p className="text-white/60 text-sm mt-3 leading-relaxed">
                {exp.description}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Penilaian: {exp.grade}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}