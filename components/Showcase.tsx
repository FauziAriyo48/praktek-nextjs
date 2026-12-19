"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const phoneY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const phoneRotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["25%", "-25%"]);
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0]
  );
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const progressText = useTransform(scrollYProgress, (v) =>
    String(Math.round(v * 100)).padStart(3, "0")
  );
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const cardLeftY = useTransform(scrollYProgress, [0, 1], ["25%", "-25%"]);
  const cardRightY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={sectionRef} id="showcase" className="relative h-[180vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        {/* Background parallax — tanpa overlay gelap yang menimpa */}
        <motion.div
          style={{ y: bgY, willChange: "transform" }}
          className="absolute inset-0 -z-10"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{ backgroundImage: "url('/projects/ijazah.png')" }}
          />
          {/* Mask lembut hanya di tepi atas/bawah agar menyatu */}
          <div
            className="absolute inset-0"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
            }}
          />
        </motion.div>

        {/* Grid dekoratif */}
        <div
          className="absolute inset-0 -z-10 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse at center, black 25%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 25%, transparent 72%)",
          }}
        />

        {/* Ring dekoratif */}
        <motion.div
          style={{ rotate: ringRotate, willChange: "transform" }}
          className="absolute w-120 h-120 md:w-160 md:h-160 rounded-full border border-white/10 -z-10"
        >
          <div className="absolute inset-8 rounded-full border border-dashed border-white/10" />
        </motion.div>

        {/* Teks besar parallax */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity, willChange: "transform, opacity" }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <h2 className="section-title text-white/10 text-[16vw] md:text-[12vw] whitespace-nowrap select-none">
            SHOWCASE
          </h2>
        </motion.div>

        {/* Mockup HP */}
        <motion.div
          style={{ y: phoneY, rotate: phoneRotate, willChange: "transform" }}
          className="relative z-10"
        >
          <div className="glass rounded-[2.5rem] p-3 w-60 h-120 md:w-70 md:h-140 shadow-2xl">
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-black">
              <InternalScroll progress={scrollYProgress} />
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-full bg-black/90 border border-white/10" />
            </div>
          </div>

          {/* Floating card kiri */}
          <motion.div
            style={{ y: cardLeftY, willChange: "transform" }}
            className="glass glass-hover absolute -left-44 top-1/4 rounded-2xl p-4 w-40 hidden md:block"
          >
            <p className="eyebrow mb-1">Realtime</p>
            <p className="text-sm text-white/80">Tingkat Kepalsuan</p>
            <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                style={{ scaleX: lineScaleX }}
                className="h-full bg-sky-400 origin-left"
              />
            </div>
          </motion.div>

          {/* Floating card kanan */}
          <motion.div
            style={{ y: cardRightY, willChange: "transform" }}
            className="glass glass-hover absolute -right-40 bottom-1/4 rounded-2xl p-4 w-40 hidden md:block"
          >
            <p className="eyebrow mb-1">Status</p>
            <p className="text-sm text-white/80">Palsu</p>
          </motion.div>
        </motion.div>

        {/* HUD */}
        <div className="absolute bottom-8 right-8 flex items-center gap-3 text-white/50 text-xs tracking-widest">
          <span>SCROLL</span>
          <div className="w-24 h-px bg-white/20 relative overflow-hidden">
            <motion.div
              style={{ scaleX: lineScaleX }}
              className="absolute inset-0 bg-sky-400 origin-left"
            />
          </div>
          <motion.span className="font-mono tabular-nums">
            {progressText}
          </motion.span>
        </div>
      </div>
    </section>
  );
}

function InternalScroll({
  progress,
}: {
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  // Langsung pakai progress tanpa spring kedua (mengurangi beban)
  const y = useTransform(progress, [0, 1], ["0%", "-66.66%"]);

  return (
    <motion.div
      style={{ y, willChange: "transform" }}
      className="absolute inset-0"
    >
      <div className="h-[300%] w-full flex flex-col">
        <div className="h-1/3 w-full relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/projects/ijazah.png"
            alt="Ijazah"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-8 left-5 right-5">
            <p className="eyebrow mb-1"></p>
            <p className="text-white font-semibold"></p>
          </div>
        </div>

        <div className="h-1/3 w-full relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/projects/ijazah.png"
            alt="Pemalsuan Ijazah"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-8 left-5 right-5">
            <p className="eyebrow mb-1">Project Ijazah</p>
            <p className="text-white font-semibold">Balmon Samarinda</p>
          </div>
        </div>

        <div className="h-1/3 w-full relative bg-linear-to-br from-sky-500/30 via-purple-500/20 to-cyan-400/20 flex items-center justify-center">
          <div className="text-center px-6">
            <p className="eyebrow mb-2">Next</p>
            <p className="text-white font-semibold text-lg">
              Building more things
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}