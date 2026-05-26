"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import dynamic from "next/dynamic";

const ThreeCanvas = dynamic(() => import("./ThreeParticles"), { ssr: false });

const FINAL_TEXT = "Commission Your Piece.";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default function Commission() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [scrambled, setScrambled] = useState(
    Array(FINAL_TEXT.length).fill(" ")
  );
  const [started, setStarted] = useState(false);

  const startScramble = useCallback(() => {
    const chars = FINAL_TEXT.split("");
    const totalDuration = 1800;
    const resolveDelay = totalDuration / chars.length;

    chars.forEach((char, i) => {
      const resolveAt = i * resolveDelay;
      const scrambleEnd = resolveAt + resolveDelay * 0.8;

      let interval: ReturnType<typeof setInterval>;
      setTimeout(() => {
        interval = setInterval(() => {
          setScrambled((prev) => {
            const next = [...prev];
            next[i] =
              char === " " || char === "."
                ? char
                : CHARS[Math.floor(Math.random() * CHARS.length)];
            return next;
          });
        }, 40);

        setTimeout(() => {
          clearInterval(interval);
          setScrambled((prev) => {
            const next = [...prev];
            next[i] = char;
            return next;
          });
        }, scrambleEnd - resolveAt);
      }, resolveAt);
    });

    // After all resolved, fade in subtitle + CTA
    setTimeout(() => {
      if (subtitleRef.current)
        gsap.to(subtitleRef.current, { opacity: 1, duration: 0.8 });
      if (ctaRef.current)
        gsap.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8 });
    }, totalDuration + 400);
  }, []);

  useEffect(() => {
    if (started) return;
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          startScramble();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [started, startScramble]);

  return (
    <section
      id="commission"
      ref={sectionRef}
      style={{
        height: "100vh",
        background: "#07070A",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Three.js particles — skipped on touch devices inside ThreeParticles */}
      <div
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
        aria-hidden="true"
      >
        <ThreeCanvas />
      </div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "0 24px",
        }}
      >
        <h2
          ref={headlineRef}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 6vw, 88px)",
            color: "#E5E1D8",
            fontWeight: 400,
            margin: 0,
            letterSpacing: "0.02em",
            whiteSpace: "pre-wrap",
          }}
        >
          {scrambled.join("")}
        </h2>

        <p
          ref={subtitleRef}
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "16px",
            color: "#C4BFB8",
            marginTop: "16px",
            opacity: 0,
          }}
        >
          Appointments by introduction only.
        </p>

        <button
          ref={ctaRef}
          data-magnetic
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 400,
            fontSize: "14px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            border: "1px solid #3B5C35",
            color: "#3B5C35",
            background: "transparent",
            padding: "18px 56px",
            borderRadius: 0,
            marginTop: "48px",
            display: "inline-block",
            opacity: 0,
            transform: "translateY(10px)",
            transition: "background 0.4s ease, color 0.4s ease",
            willChange: "transform",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "#3B5C35";
            (e.currentTarget as HTMLElement).style.color = "#E5E1D8";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "transparent";
            (e.currentTarget as HTMLElement).style.color = "#3B5C35";
          }}
        >
          Begin
        </button>
      </div>
    </section>
  );
}
