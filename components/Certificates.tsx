"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { certificates } from "@/lib/data";
import Reveal from "./Reveal";

export default function Certificates() {
  const [active, setActive] = useState<(typeof certificates)[number] | null>(null);

  return (
    <section id="certificates" className="max-w-5xl mx-auto px-6 py-24">
      <Reveal>
        <p className="text-sky-400 text-sm tracking-widest uppercase mb-2">
          Achievements
        </p>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gradient mb-10">
          Certificates
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-6">
        {certificates.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 0.1}>
            <div className="glass glass-hover rounded-3xl p-6 h-full flex flex-col">
              <div className="rounded-2xl overflow-hidden mb-4 bg-white/5 aspect-video">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-base leading-snug">{cert.title}</h3>
              <p className="text-white/50 text-xs mt-1">
                {cert.issuer} · {cert.date}
              </p>
              <p className="text-white/65 text-sm mt-3 leading-relaxed flex-1">
                {cert.description}
              </p>
              <button
                onClick={() => setActive(cert)}
                className="mt-5 glass rounded-full px-4 py-2 text-sm text-white/85 hover:text-white transition-colors w-fit"
              >
                Preview
              </button>
            </div>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-100 bg-black/70 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-3xl p-4 max-w-3xl w-full relative"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 glass rounded-full p-2"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.image}
                alt={active.title}
                className="w-full rounded-2xl"
              />
              <p className="text-sm text-white/70 mt-3 px-2">
                {active.title} — Cert ID: {active.certId}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}