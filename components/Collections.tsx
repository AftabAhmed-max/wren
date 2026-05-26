"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const COLLECTIONS = [
  {
    name: "The Moors",
    desc: "Dramatic outerwear inspired by the English landscape",
    image: "https://images.unsplash.com/photo-1627668221308-107bd8a8d237?w=800&q=80&fit=crop",
  },
  {
    name: "Mayfair",
    desc: "Occasion wear for the considered life",
    image: "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=800&q=80&fit=crop",
  },
  {
    name: "Fog",
    desc: "Understated everyday luxury",
    image: "https://images.unsplash.com/photo-1614010966237-74489a16848b?w=800&q=80&fit=crop",
  },
  {
    name: "Savile",
    desc: "Bespoke tailoring, by appointment",
    image: "https://images.unsplash.com/photo-1633655442356-ab2dbc69c772?w=800&q=80&fit=crop",
  },
  {
    name: "The Estate",
    desc: "Heritage country wear, reimagined",
    image: "https://images.unsplash.com/photo-1544774210-075d2f16e35d?w=800&q=80&fit=crop",
  },
  {
    name: "Nocturne",
    desc: "Evening wear for those who prefer the dark",
    image: "https://images.unsplash.com/photo-1764998112562-951d6f0abb62?w=800&q=80&fit=crop",
  },
];

export default function Collections() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  // Store VanillaTilt instances for cleanup
  const tiltCardsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const isMobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
    const cards = cardsRef.current.filter(Boolean);

    if (!isMobile) {
      // Horizontal scroll
      const totalWidth = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${totalWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Card stagger in
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, x: 60 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
            delay: i * 0.1,
          }
        );
      });

      // VanillaTilt — desktop only, never on touch devices
      import("vanilla-tilt").then(({ default: VanillaTilt }) => {
        cards.forEach((card) => {
          VanillaTilt.init(card, {
            max: 4,
            scale: 1.02,
            speed: 400,
            glare: true,
            "max-glare": 0.08,
          });
          tiltCardsRef.current.push(card);
        });
      });
    }

    return () => {
      // Kill all ScrollTriggers attached to this section
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
      // Destroy VanillaTilt instances
      tiltCardsRef.current.forEach((el) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if ((el as any).vanillaTilt) (el as any).vanillaTilt.destroy();
      });
      tiltCardsRef.current = [];
    };
  }, []);

  const handleCardMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const desc = card.querySelector<HTMLElement>(".card-desc");
    const line = card.querySelector<HTMLElement>(".card-line");
    if (desc) gsap.to(desc, { opacity: 1, y: 0, duration: 0.3 });
    if (line) gsap.to(line, { width: "40px", duration: 0.4, ease: "power2.out" });
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const desc = card.querySelector<HTMLElement>(".card-desc");
    const line = card.querySelector<HTMLElement>(".card-line");
    if (desc) gsap.to(desc, { opacity: 0, y: 12, duration: 0.3 });
    if (line) gsap.to(line, { width: 0, duration: 0.3 });
  };

  return (
    <div id="collections">
      {/* Section header */}
      <div style={{ padding: "80px 48px 0", background: "#07070A" }}
        className="collections-header">
        <style>{`
          @media (max-width: 768px) {
            .collections-header { padding: 64px 24px 0 !important; }
          }
        `}</style>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "11px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#C4BFB8",
            marginBottom: "12px",
          }}
        >
          Collections
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 4vw, 48px)",
            color: "#E5E1D8",
            fontWeight: 400,
            margin: 0,
          }}
        >
          The Current Season
        </h2>
      </div>

      {/* Horizontal scroll container — converted to vertical stack on mobile */}
      <div
        ref={sectionRef}
        style={{
          overflow: "hidden",
          position: "relative",
          background: "#07070A",
          paddingTop: "40px",
        }}
      >
        <div
          ref={trackRef}
          className="collections-track"
          style={{
            display: "flex",
            width: "fit-content",
            padding: "0 48px 80px",
            gap: "24px",
            willChange: "transform",
          }}
        >
          {COLLECTIONS.map((col, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              onMouseEnter={handleCardMouseEnter}
              onMouseLeave={handleCardMouseLeave}
              className="collection-card"
              style={{
                width: "clamp(280px, 30vw, 380px)",
                height: "520px",
                background: "#07070A",
                flexShrink: 0,
                position: "relative",
                overflow: "hidden",
                willChange: "transform",
              }}
            >
              {/* Background photograph */}
              <Image
                src={col.image}
                alt={`${col.name} collection — ${col.desc}`}
                fill
                sizes="(max-width: 768px) 100vw, 380px"
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to bottom, transparent 40%, rgba(7,7,10,0.9) 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* Card content */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "32px",
                }}
              >
                <div
                  className="card-line"
                  style={{
                    height: "1px",
                    width: 0,
                    backgroundColor: "#3B5C35",
                    marginBottom: "16px",
                    willChange: "width",
                  }}
                />
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    fontSize: "28px",
                    color: "#E5E1D8",
                    fontWeight: 400,
                    margin: "0 0 8px",
                  }}
                >
                  {col.name}
                </h3>
                <p
                  className="card-desc"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 300,
                    fontSize: "13px",
                    color: "#C4BFB8",
                    margin: 0,
                    opacity: 0,
                    transform: "translateY(12px)",
                    willChange: "opacity, transform",
                  }}
                >
                  {col.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
