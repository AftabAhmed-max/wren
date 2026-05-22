"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORDS = ["We", "don't", "follow", "seasons.", "We", "define", "them."];

export default function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const sticky = stickyRef.current;
    const wordsEl = wordsRef.current;
    const lineEl = lineRef.current;
    if (!container || !sticky || !wordsEl || !lineEl) return;

    const wordEls = wordsEl.querySelectorAll<HTMLSpanElement>(".manifesto-word");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        pin: sticky,
        anticipatePin: 1,
      },
    });

    wordEls.forEach((word, i) => {
      tl.to(
        word,
        { opacity: 1, duration: 1 },
        i * 1.2
      );
    });

    tl.fromTo(
      lineEl,
      { width: 0 },
      { width: "200px", duration: 1.5, ease: "power2.out" },
      WORDS.length * 1.2
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === container) st.kill();
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ height: "200vh", position: "relative", background: "#07070A" }}
    >
      <div
        ref={stickyRef}
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#07070A",
          position: "relative",
        }}
      >
        <div
          ref={wordsRef}
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.15em",
            maxWidth: "900px",
            padding: "0 48px",
          }}
        >
          {WORDS.map((word, i) => (
            <span
              key={i}
              className="manifesto-word"
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "clamp(36px, 5vw, 72px)",
                color: "#E5E1D8",
                opacity: 0,
                marginRight: "0.25em",
                willChange: "opacity",
              }}
            >
              {word}
            </span>
          ))}
        </div>

        <div
          ref={lineRef}
          style={{
            height: "1px",
            width: 0,
            backgroundColor: "#3B5C35",
            marginTop: "40px",
            willChange: "width",
          }}
        />
      </div>
    </div>
  );
}
