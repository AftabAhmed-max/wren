"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";

export default function Hero() {
  const headlineRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const estRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const scrollDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Split WREN into characters manually
    const headline = headlineRef.current;
    if (!headline) return;

    const text = "WREN";
    headline.innerHTML = text
      .split("")
      .map(
        (char) =>
          `<span style="display:inline-block; will-change:transform; overflow:hidden"><span class="char" style="display:inline-block; will-change:transform">${char}</span></span>`
      )
      .join("");

    const chars = headline.querySelectorAll(".char");
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      chars,
      { y: 120, opacity: 0, rotateX: 25 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        stagger: 0.04,
        duration: 1.2,
        ease: "power3.out",
      }
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: "power2.out" },
        "-=0.4"
      )
      .fromTo(
        lineRef.current,
        { width: 0 },
        { width: "40px", duration: 0.8, ease: "power2.out" },
        "-=0.6"
      )
      .fromTo(
        estRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        "-=0.6"
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.4"
      );

    // Scroll dot bounce
    if (scrollDotRef.current) {
      gsap.to(scrollDotRef.current, {
        y: 40,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    }
  }, []);

  return (
    <section
      style={{
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Background photograph */}
      <div style={{ position: "absolute", inset: 0 }}>
        <Image
          src="https://images.unsplash.com/photo-1709973540503-77d699279634?w=1920&q=80&fit=crop"
          alt="Fashion editorial portrait — Oliver Wren hero"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center top" }}
          loading="eager"
          priority
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(7,7,10,0.45), rgba(7,7,10,0.75))",
          }}
        />
      </div>

      {/* Bottom fade */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "35%",
          background: "linear-gradient(to bottom, transparent, #07070A)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingBottom: "80px",
          paddingLeft: "24px",
          paddingRight: "24px",
        }}
      >
        {/* Headline */}
        <div
          ref={headlineRef}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(80px, 18vw, 260px)",
            letterSpacing: "0.25em",
            fontWeight: 400,
            color: "#E5E1D8",
            lineHeight: 1,
            perspective: "800px",
            marginBottom: "24px",
          }}
        >
          WREN
        </div>

        {/* Subtitle */}
        <div
          ref={subtitleRef}
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "13px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#C4BFB8",
            opacity: 0,
            marginBottom: "32px",
            textAlign: "center",
          }}
        >
          Oliver Wren &mdash; Mayfair, London
        </div>

        {/* Line + Est */}
        <div
          style={{ display: "flex", alignItems: "center", gap: "48px" }}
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
          <div
            ref={estRef}
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 300,
              fontSize: "12px",
              letterSpacing: "0.2em",
              color: "#C4BFB8",
              opacity: 0,
            }}
          >
            Est. 2009
          </div>
        </div>
      </div>

      {/* CTA button — bottom right on desktop, bottom-center on mobile */}
      <button
        ref={ctaRef}
        data-magnetic
        className="hero-cta"
        style={{
          position: "absolute",
          bottom: "80px",
          right: "48px",
          fontFamily: "var(--font-body)",
          fontWeight: 400,
          fontSize: "13px",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          border: "1px solid rgba(229,225,216,0.15)",
          color: "#E5E1D8",
          background: "transparent",
          padding: "16px 40px",
          borderRadius: 0,
          zIndex: 2,
          opacity: 0,
          transition: "border-color 0.3s ease, color 0.3s ease",
          whiteSpace: "nowrap",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = "#3B5C35";
          (e.currentTarget as HTMLElement).style.color = "#3B5C35";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor =
            "rgba(229,225,216,0.15)";
          (e.currentTarget as HTMLElement).style.color = "#E5E1D8";
        }}
      >
        Enter the Atelier
      </button>

      {/* Scroll indicator — bottom center; hidden on mobile */}
      <div
        className="hero-scroll-indicator"
        style={{
          position: "absolute",
          bottom: "48px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          zIndex: 2,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "1px",
            height: "60px",
            backgroundColor: "#1C1C22",
            overflow: "hidden",
          }}
        >
          <div
            ref={scrollDotRef}
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "3px",
              height: "3px",
              borderRadius: "50%",
              backgroundColor: "#3B5C35",
              willChange: "transform",
            }}
          />
        </div>
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "11px",
            letterSpacing: "0.2em",
            color: "#C4BFB8",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
      </div>
    </section>
  );
}
