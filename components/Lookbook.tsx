"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const WORKS = [
  {
    title: "Nocturne III",
    category: "Evening Wear",
    year: "2024",
    image: "https://images.unsplash.com/photo-1764998112464-f293be747d84?w=800&q=80&fit=crop",
  },
  {
    title: "Moors Campaign",
    category: "Editorial",
    year: "2024",
    image: "https://images.unsplash.com/photo-1546572797-e8c933a75a1f?w=800&q=80&fit=crop",
  },
  {
    title: "The Quiet Collection",
    category: "Ready-to-Wear",
    year: "2023",
    image: "https://images.unsplash.com/photo-1772529375232-0257bffd472d?w=800&q=80&fit=crop",
  },
  {
    title: "Estate Revival",
    category: "Heritage",
    year: "2023",
    image: "https://images.unsplash.com/photo-1633588569358-f3e2ba947c6c?w=800&q=80&fit=crop",
  },
  {
    title: "Savile Retrospective",
    category: "Bespoke",
    year: "2022",
    image: "https://images.unsplash.com/photo-1536303158031-c868b371399f?w=800&q=80&fit=crop",
  },
  {
    title: "Winter Commission Series",
    category: "Couture",
    year: "2022",
    image: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&q=80&fit=crop",
  },
];

export default function Lookbook() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);
  const floatingRef = useRef<HTMLDivElement>(null);
  const floatingImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const floating = floatingRef.current;
    if (!section || !floating) return;

    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    const items = itemsRef.current.filter(Boolean);

    // Stagger in
    gsap.fromTo(
      items,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.08,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );

    let cleanupMouse: (() => void) | null = null;

    if (!isTouch) {
      // Floating image cursor follow — desktop only
      const quickX = gsap.quickTo(floating, "x", { duration: 0.6, ease: "power3" });
      const quickY = gsap.quickTo(floating, "y", { duration: 0.6, ease: "power3" });

      const onMouseMove = (e: MouseEvent) => {
        quickX(e.clientX - 140);
        quickY(e.clientY - 190);
      };

      window.addEventListener("mousemove", onMouseMove);
      cleanupMouse = () => window.removeEventListener("mousemove", onMouseMove);
    }

    return () => {
      if (cleanupMouse) cleanupMouse();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
    };
  }, []);

  const handleItemEnter = (i: number) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const floating = floatingRef.current;
    const img = floatingImgRef.current;
    if (!floating || !img) return;
    img.src = WORKS[i].image;
    gsap.to(floating, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" });
  };

  const handleItemLeave = () => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const floating = floatingRef.current;
    if (!floating) return;
    gsap.to(floating, { opacity: 0, scale: 0.95, duration: 0.3 });
  };

  return (
    <section
      ref={sectionRef}
      style={{ background: "#07070A", padding: "120px 48px" }}
      className="lookbook-section"
    >
      <style>{`
        @media (max-width: 768px) {
          .lookbook-section { padding: 80px 24px !important; }
        }
      `}</style>

      {/* Floating image — desktop only */}
      <div
        ref={floatingRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          width: "280px",
          height: "380px",
          pointerEvents: "none",
          opacity: 0,
          zIndex: 100,
          top: 0,
          left: 0,
          overflow: "hidden",
          willChange: "transform, opacity",
          transform: "scale(0.95)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={floatingImgRef}
          src={WORKS[0].image}
          alt=""
          aria-hidden="true"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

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
        Selected Work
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
        The Lookbook
      </h2>

      {/* Grid — 3 cols desktop, 2 cols at 768px, 1 col at 480px */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "0",
        }}
        className="lookbook-grid"
      >
        {WORKS.map((work, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) itemsRef.current[i] = el;
            }}
            onMouseEnter={() => handleItemEnter(i)}
            onMouseLeave={handleItemLeave}
            className="lookbook-item"
            style={{
              padding: "32px 0",
              borderBottom: "1px solid #1C1C22",
              borderRight: i % 3 !== 2 ? "1px solid #1C1C22" : "none",
              paddingLeft: i % 3 !== 0 ? "32px" : "0",
              paddingRight: i % 3 !== 2 ? "32px" : "0",
              opacity: 0,
              willChange: "opacity, transform",
            }}
          >
            {/* Thumbnail */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "200px",
                overflow: "hidden",
                marginBottom: "16px",
              }}
            >
              <Image
                src={work.image}
                alt={`${work.title} — ${work.category} by Oliver Wren, ${work.year}`}
                fill
                sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
            </div>

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 300,
                fontSize: "11px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#3B5C35",
                margin: "0 0 8px",
              }}
            >
              {work.category}
            </p>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "20px",
                color: "#E5E1D8",
                fontWeight: 400,
                margin: "0 0 8px",
              }}
            >
              {work.title}
            </h3>
            <div
              style={{
                height: "1px",
                backgroundColor: "#1C1C22",
                margin: "16px 0",
              }}
            />
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 300,
                fontSize: "13px",
                color: "#C4BFB8",
                margin: 0,
              }}
            >
              {work.year}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
