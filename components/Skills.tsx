import { skills } from "@/lib/data";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 py-24">
      <Reveal>
        <p className="eyebrow mb-3">My Expertise</p>
        <h2 className="section-title text-gradient mb-10">
        <Typewriter text="Skills" speed={45} />
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.12}>
            <div className="glass glass-hover rounded-3xl p-7 h-full">
              <h3 className="text-xl font-semibold mb-5 text-sky-300">
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-white/80 text-sm md:text-base"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}