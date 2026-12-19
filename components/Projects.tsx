import { projects } from "@/lib/data";
import Reveal from "./Reveal";
import { ExternalLink } from "lucide-react";
import Typewriter from "./Typewriter";

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-24">
      <Reveal>
        <p className="eyebrow mb-3">My Work</p>
        <h2 className="section-title text-gradient mb-10">
        <Typewriter text="Featured Projects" speed={40} />
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.12}>
            <div className="glass glass-hover rounded-3xl overflow-hidden h-full flex flex-col">
              <div className="aspect-video bg-white/5 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-sky-400 uppercase tracking-widest mb-1">
                  {project.subtitle}
                </p>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-white/65 text-sm leading-relaxed flex-1">
                  {project.description}
                </p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 glass rounded-full px-5 py-2.5 text-sm text-white inline-flex items-center gap-2 w-fit hover:border-white/30 transition-colors"
                >
                  {project.linkLabel}
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}