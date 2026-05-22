"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 16, label: "Years of practice", suffix: "" },
  { value: 600, label: "Bespoke commissions", suffix: "+" },
  { value: 28, label: "International showcases", suffix: "" },
  { value: 4, label: "British Fashion Awards", suffix: "" },
];

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const numbersRef = useRef<HTMLDivElement[]>([]);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = itemsRef.current.filter(Boolean);

    gsap.fromTo(
      items,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );

    import("countup.js").then(({ CountUp }) => {
      numbersRef.current.filter(Boolean).forEach((el, i) => {
        const stat = STATS[i];
        const cu = new CountUp(el, stat.value, {
          startVal: 0,
          duration: 2.5,
          suffix: stat.suffix,
          useEasing: true,
          easingFn: (t: number, b: number, c: number, d: number) =>
            c * (1 - Math.pow(1 - t / d, 3)) + b,
        });
        ScrollTrigger.create({
          trigger: section,
          start: "top 70%",
          onEnter: () => cu.start(),
          once: true,
        });
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#0F0F14",
        padding: "100px 48px",
        borderTop: "1px solid #1C1C22",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "40px",
        }}
        className="stats-grid"
      >
        <style>{`
          @media (max-width: 768px) {
            .stats-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
        `}</style>
        {STATS.map((stat, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) itemsRef.current[i] = el;
            }}
            style={{ opacity: 0, textAlign: "center" }}
          >
            <div
              ref={(el) => {
                if (el) numbersRef.current[i] = el;
              }}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(48px, 6vw, 80px)",
                color: "#E5E1D8",
                fontWeight: 400,
                lineHeight: 1,
              }}
            >
              0
            </div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 300,
                fontSize: "13px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#C4BFB8",
                marginTop: "12px",
                margin: "12px 0 0",
              }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
