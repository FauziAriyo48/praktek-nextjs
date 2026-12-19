"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, motion } from "framer-motion";

export default function Typewriter({
  text,
  speed = 28,
  delay = 0,
  className = "",
}: {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let rafId: number;
    let startTime: number | null = null;
    let lastIndex = 0;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime - delay;

      if (elapsed >= 0) {
        const targetIndex = Math.min(
          text.length,
          Math.floor(elapsed / speed)
        );

        if (targetIndex > lastIndex) {
          lastIndex = targetIndex;
          setCount(targetIndex);
        }

        if (targetIndex >= text.length) return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, text, speed, delay]);

  return (
    <span ref={ref} className={`grid ${className}`}>
      {/* Placeholder tak terlihat untuk mengunci ukuran */}
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {text}
      </span>

      {/* Teks yang sudah muncul dengan fade-in + blur lembut */}
      <motion.span
        className="col-start-1 row-start-1 wrap-break-word"
        initial={{ opacity: 0.85, filter: "blur(2px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        key={count}
      >
        {text.slice(0, count)}
      </motion.span>
    </span>
  );
}