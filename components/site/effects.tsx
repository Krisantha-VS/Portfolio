"use client";

import { useEffect } from "react";

const CHARS = "!<>-_/[]{}=+*^?#01";

/**
 * Small progressive-enhancement layer, no markup of its own:
 * - pauses time-based loops in sections that are off-screen ([data-off]);
 * - scrambles [data-scr] labels once when they enter the viewport;
 * - magnetic pull on .mag buttons and tilt on .hov cards (fine pointers only).
 * Everything is skipped under prefers-reduced-motion.
 */
export function Effects() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];

    const loops = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) en.target.removeAttribute("data-off");
          else en.target.setAttribute("data-off", "");
        }),
      { rootMargin: "120px 0px" },
    );
    document.querySelectorAll("section, [data-loop]").forEach((el) => loops.observe(el));

    let scr: IntersectionObserver | null = null;
    if (!reduced) {
      scr = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            const el = en.target as HTMLElement;
            scr?.unobserve(el);
            const final = el.textContent ?? "";
            const total = 18;
            let f = 0;
            const step = () => {
              f++;
              el.textContent = final
                .split("")
                .map((ch, i) => (ch === " " || i < (f / total) * final.length ? ch : CHARS[(Math.random() * CHARS.length) | 0]))
                .join("");
              if (f < total) timers.push(window.setTimeout(step, 35));
              else el.textContent = final;
            };
            step();
          }),
        { threshold: 0.6 },
      );
      document.querySelectorAll("[data-scr]").forEach((el) => scr?.observe(el));
    }

    const fine = matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const mag = t?.closest<HTMLElement>(".mag");
      if (mag) {
        const r = mag.getBoundingClientRect();
        mag.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1)}px,${((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1)}px)`;
      }
      const hov = t?.closest<HTMLElement>(".hov");
      if (hov) {
        const r = hov.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        hov.style.transform = `perspective(1000px) rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
      }
    };
    const onOut = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const rel = e.relatedTarget as Node | null;
      for (const sel of [".mag", ".hov"]) {
        const el = t?.closest<HTMLElement>(sel);
        if (el && !(rel && el.contains(rel))) el.style.transform = "";
      }
    };
    if (fine && !reduced) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerout", onOut, { passive: true });
    }

    return () => {
      loops.disconnect();
      scr?.disconnect();
      timers.forEach(clearTimeout);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return null;
}
