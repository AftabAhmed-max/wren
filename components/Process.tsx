"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: "01",
    title: "Consultation",
    desc: "A private appointment at the Mayfair atelier. We listen more than we speak.",
  },
  {
    num: "02",
    title: "Fabric Selection",
    desc: "Every cloth is sourced from four mills in England, Scotland, and Italy. Nothing else.",
  },
  {
    num: "03",
    title: "Pattern and Cut",
    desc: "Each pattern is drawn by hand. No digital shortcuts. The first toile is fitted within six weeks.",
  },
  {
    num: "04",
    title: "Final Fitting",
    desc: "Two to three fittings before the piece is released. It leaves when it is ready.",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);
  const numbersRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    // Draw the line
    gsap.fromTo(
      line,
      { width: 0 },
      {
        width: "100%",
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Stagger steps
    const steps = stepsRef.current.filter(Boolean);
    gsap.fromTo(
      steps,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // CountUp on numbers
    import("countup.js").then(({ CountUp }) => {
      numbersRef.current.filter(Boolean).forEach((el, i) => {
        const cu = new CountUp(el, i + 1, {
          startVal: 0,
          duration: 1.5,
          formattingFn: (n: number) => `0${n}`,
          useEasing: true,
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
      id="process"
      ref={sectionRef}
      style={{
        background: "#07070A",
        padding: "120px 48px",
      }}
    >
      {/* Header */}
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 300,
          fontSize: "11px",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "#C4BFB8",
          margin: "0 0 12px",
        }}
      >
        The Atelier
      </p>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(32px, 4vw, 48px)",
          color: "#E5E1D8",
          fontWeight: 400,
          margin: "0 0 80px",
        }}
      >
        How we work
      </h2>

      {/* Connecting line */}
      <div
        style={{ position: "relative", marginBottom: "48px" }}
      >
        <div
          ref={lineRef}
          style={{
            height: "1px",
            width: 0,
            backgroundColor: "#3B5C35",
            willChange: "width",
          }}
        />
      </div>

      {/* Steps */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "40px",
        }}
        className="process-grid"
      >
        <style>{`
          @media (max-width: 768px) {
            .process-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
        {STEPS.map((step, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) stepsRef.current[i] = el;
            }}
            style={{ opacity: 0 }}
          >
            <div
              ref={(el) => {
                if (el) numbersRef.current[i] = el;
              }}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(60px, 7vw, 96px)",
                color: "#1C1C22",
                fontWeight: 400,
                lineHeight: 1,
                marginBottom: "16px",
                userSelect: "none",
              }}
            >
              {step.num}
            </div>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "clamp(18px, 2vw, 22px)",
                color: "#E5E1D8",
                fontWeight: 400,
                margin: "0 0 12px",
              }}
            >
              {step.title}
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 300,
                fontSize: "14px",
                color: "#C4BFB8",
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
