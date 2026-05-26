"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const left = leftRef.current;
    const right = rightContentRef.current;
    if (!left || !right) return;

    // Curtain reveal on left
    gsap.fromTo(
      left,
      { clipPath: "inset(0 0 100% 0)" },
      {
        clipPath: "inset(0 0 0% 0)",
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: left,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Right content stagger
    const items = right.querySelectorAll("[data-animate]");
    gsap.fromTo(
      items,
      { x: 40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: right,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === left || st.trigger === right) st.kill();
      });
    };
  }, []);

  return (
    <section
      id="atelier"
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        background: "#07070A",
      }}
      className="about-section"
    >
      <style>{`
        @media (max-width: 768px) {
          .about-section {
            grid-template-columns: 1fr !important;
          }
          .about-image-col {
            min-height: 300px !important;
          }
          .about-right-col {
            padding: 48px 24px !important;
            border-left: none !important;
            border-top: 1px solid #1C1C22 !important;
          }
        }
      `}</style>

      {/* Left column — image */}
      <div
        ref={leftRef}
        className="about-image-col"
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "600px",
          background: "#07070A",
          willChange: "clip-path",
        }}
      >
        {/* Background photograph */}
        <Image
          src="https://images.unsplash.com/photo-1633655442164-da26330e85b4?w=1200&q=80&fit=crop"
          alt="Oliver Wren Mayfair atelier — bespoke tailoring workroom"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
          loading="lazy"
        />
        {/* Dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(7,7,10,0.2), rgba(7,7,10,0.5))",
            pointerEvents: "none",
          }}
        />

        {/* Vertical label */}
        <div
          style={{
            position: "absolute",
            left: "24px",
            top: "50%",
            transform: "translateY(-50%) rotate(-90deg)",
            transformOrigin: "center center",
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "11px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#3B5C35",
            whiteSpace: "nowrap",
          }}
        >
          Oliver Wren
        </div>

        {/* Year */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: "var(--font-display)",
            fontSize: "clamp(80px, 12vw, 180px)",
            fontWeight: 400,
            color: "rgba(229,225,216,0.03)",
            userSelect: "none",
            letterSpacing: "0.05em",
          }}
        >
          2009
        </div>
      </div>

      {/* Right column */}
      <div
        className="about-right-col"
        style={{
          background: "#0F0F14",
          padding: "80px 64px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          borderLeft: "1px solid #1C1C22",
        }}
      >
        <div ref={rightContentRef}>
          <p
            data-animate
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 300,
              fontSize: "11px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#3B5C35",
              margin: "0 0 8px",
            }}
          >
            About the Designer
          </p>

          <h2
            data-animate
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 3.5vw, 42px)",
              color: "#E5E1D8",
              fontWeight: 400,
              lineHeight: 1.15,
              margin: "16px 0 32px",
            }}
          >
            Thirty years of silence and precision.
          </h2>

          <p
            data-animate
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 300,
              fontSize: "16px",
              color: "#C4BFB8",
              lineHeight: 1.9,
              margin: 0,
            }}
          >
            Oliver Wren trained under two of Europe&apos;s most demanding couturiers
            before establishing his Mayfair atelier in 2009. His work is
            characterised by a reluctance to speak &mdash; letting structure, weight,
            and fall do everything words cannot.
          </p>

          <p
            data-animate
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 300,
              fontSize: "16px",
              color: "#C4BFB8",
              lineHeight: 1.9,
              marginTop: "20px",
            }}
          >
            Every piece begins not with a sketch but with a silence &mdash; a moment
            held in the workroom before the first cut is made. This discipline
            has made WREN one of Britain&apos;s most quietly celebrated houses.
          </p>

          <div
            data-animate
            style={{
              height: "1px",
              backgroundColor: "#1C1C22",
              margin: "40px 0",
            }}
          />

          <div
            data-animate
            style={{ display: "flex", gap: "64px", flexWrap: "wrap" }}
          >
            {[
              { label: "Founded", value: "Est. 2009" },
              { label: "Location", value: "Mayfair, London" },
            ].map(({ label, value }) => (
              <div key={label}>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 300,
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#C4BFB8",
                    margin: "0 0 6px",
                  }}
                >
                  {label}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "20px",
                    color: "#E5E1D8",
                    fontWeight: 400,
                    margin: 0,
                  }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
