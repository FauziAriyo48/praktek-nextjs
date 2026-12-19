import { profile } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-24">
      <Reveal>
        <p className="text-sky-400 text-sm tracking-widest uppercase mb-2">
          About Me
        </p>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gradient mb-10">
          Education &amp; Background
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        <Reveal delay={0.1}>
          <div className="glass glass-hover rounded-3xl p-7 h-full">
            <h3 className="text-xl font-semibold mb-1">{profile.institution}</h3>
            <p className="text-white/60 text-sm mb-4">
              {profile.department} · {profile.major}
            </p>
            <p className="text-white/75 leading-relaxed text-sm md:text-base">
              {profile.bio}
            </p>
            <div className="flex items-center gap-6 mt-6 text-sm text-white/60">
              <span>{profile.graduation}</span>
              <span className="text-sky-400 font-medium">
                {profile.projectsCount} Projects
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="glass glass-hover rounded-3xl p-7 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-4">Graduate Profile</h3>
              <p className="text-white/70 text-sm md:text-base leading-relaxed">
                Graduate in Computer Engineering Technology — focused on embedded
                systems, networking, and software development for IoT and digital
                systems.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="glass rounded-2xl p-4 text-center">
                <p className="text-2xl font-bold text-gradient">2026</p>
                <p className="text-xs text-white/50 mt-1">Graduated</p>
              </div>
              <div className="glass rounded-2xl p-4 text-center">
                <p className="text-2xl font-bold text-gradient">5+</p>
                <p className="text-xs text-white/50 mt-1">Projects</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}