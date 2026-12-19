"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function Typewriter({
  text,
  speed = 28,
  delay = 0,
  className = "",
  showCursor = true,
}: {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  showCursor?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;

    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [inView, text, speed, delay]);

  return (
    <span ref={ref} className={className}>
      {displayed}
      {showCursor && (
        <span
          className={`inline-block w-0.5 h-[1em] ml-0.5 align-middle bg-sky-400 ${
            done ? "animate-pulse" : ""
          }`}
        />
      )}
    </span>
  );
}