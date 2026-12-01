"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { photo } from "@/constants/site";
import type { Highlight } from "@/constants/destinations";

function MountainLines() {
  return (
    <svg aria-hidden viewBox="0 0 400 200" className="absolute inset-x-0 bottom-0 h-1/2 w-full text-cream/15" preserveAspectRatio="none">
      <path d="M0 170 L70 90 L120 130 L190 40 L260 120 L300 80 L400 160" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path d="M0 200 L90 140 L150 170 L230 110 L320 160 L400 130" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path d="M176 56 L190 40 L206 62" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function HighlightCard({ h, index }: { h: Highlight; index: number }) {
  const n = String(index + 1).padStart(2, "0");
  return (
    <article className="group relative isolate flex aspect-[4/5] w-[min(360px,82vw)] shrink-0 flex-col justify-end overflow-hidden rounded-[28px] bg-forest p-6 text-cream shadow-[0_24px_50px_-28px_rgba(20,42,30,0.7)] lg:w-[380px]">
      {h.photo ? (
        <>
          <Image
            src={photo(h.photo, 760, 950)}
            alt={h.alt ?? h.name}
            fill
            sizes="(min-width: 1024px) 380px, 82vw"
            className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/45 to-transparent" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(120%_80%_at_80%_0%,rgba(247,148,29,0.28),transparent_60%)]" />
          <MountainLines />
        </>
      )}
      <span className="absolute left-6 top-6 font-display text-5xl font-extrabold text-gold/90 transition-transform duration-500 group-hover:-translate-y-1">
        {n}
      </span>
      <h3 className="font-display text-2xl font-bold">{h.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-cream/80 transition-colors duration-300 group-hover:text-cream">{h.body}</p>
      <span className="mt-4 block h-px w-10 bg-gold transition-all duration-500 group-hover:w-24" />
    </article>
  );
}

/**
 * "Places to explore". Laptops: the section pins and the cards slide sideways as you scroll.
 * Phones: a swipeable row.
 */
export function HighlightsScroller({ name, highlights }: { name: string; highlights: Highlight[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const measure = () => {
      const t = track.current;
      if (!t) return;
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      setDistance(wide ? Math.max(0, t.scrollWidth - window.innerWidth + 64) : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const intro = (
    <div className="flex w-full shrink-0 flex-col justify-end pb-2 lg:w-[380px] lg:justify-center lg:pb-0">
      <p className="eyebrow">Places to explore</p>
      <h2 className="section-title mt-3">Well-known spots in {name}</h2>
      <p className="mt-4 max-w-sm text-muted">
        A taste of what the region is known for. We&apos;ll shape the route around what you&apos;d
        most like to see.
      </p>
      <div className="mt-8 hidden h-1 w-48 overflow-hidden rounded-full bg-forest/10 lg:block">
        <motion.div className="h-full origin-left rounded-full bg-sunset" style={{ scaleX: progress }} />
      </div>
      <p className="mt-3 hidden text-xs text-muted lg:block">Keep scrolling →</p>
    </div>
  );

  return (
    <section
      ref={section}
      className="relative bg-cream-dark"
      style={distance ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className={distance ? "sticky top-0 flex h-screen items-center overflow-hidden" : "py-20 sm:py-24"}>
        <motion.div
          ref={track}
          style={distance ? { x } : undefined}
          className="flex flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-6 lg:pl-[max(2rem,calc((100vw-1200px)/2+2rem))] lg:pr-16"
        >
          {intro}
          <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 sm:scroll-px-6 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
            {highlights.map((h, i) => (
              <motion.div
                key={h.name}
                className="snap-start"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: Math.min(i, 3) * 0.08, ease: "easeOut" }}
              >
                <HighlightCard h={h} index={i} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
