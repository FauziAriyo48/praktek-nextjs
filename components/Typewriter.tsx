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
    <span ref={ref} className={`relative inline-block ${className}`}>
        <span className="invisible" aria-hidden="true">
        {text}
        </span>
        <span className="absolute left-0 top-0 whitespace-pre-wrap text-gradient">
        {text.slice(0, count)}
        </span>
    </span>
    );
}