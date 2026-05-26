"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!linksRef.current) return;
    const items = linksRef.current.querySelectorAll("[data-nav-item]");
    gsap.fromTo(
      items,
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.5,
      }
    );
  }, []);

  // Magnetic effect — desktop / pointer-fine only
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const magneticEls = document.querySelectorAll<HTMLElement>("[data-magnetic]");
    const handlers: Array<{ el: HTMLElement; move: (e: MouseEvent) => void; leave: () => void }> = [];

    magneticEls.forEach((el) => {
      const move = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          const strength = (80 - dist) / 80;
          gsap.to(el, {
            x: dx * strength * 0.4,
            y: dy * strength * 0.4,
            duration: 0.3,
            ease: "power2.out",
          });
        }
      };
      const leave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
      };
      window.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      handlers.push({ el, move, leave });
    });

    return () => {
      handlers.forEach(({ el, move, leave }) => {
        window.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>{`
        .nav-links-desktop {
          display: flex;
          align-items: center;
          gap: 40px;
        }
        .nav-hamburger {
          display: none;
        }
        @media (max-width: 768px) {
          .nav-links-desktop {
            display: none !important;
          }
          .nav-hamburger {
            display: flex !important;
          }
          nav[data-wren-nav] {
            padding: 20px 24px !important;
          }
        }
      `}</style>

      {/* Desktop + Mobile nav bar */}
      <nav
        ref={navRef}
        data-wren-nav
        role="navigation"
        aria-label="Main navigation"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: "24px 48px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: scrolled ? "rgba(7,7,10,0.9)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          transition: "background 0.4s ease, backdrop-filter 0.4s ease",
        }}
      >
        {/* Wordmark */}
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "15px",
            letterSpacing: "0.3em",
            color: "#E5E1D8",
            fontWeight: 400,
          }}
        >
          WREN
        </div>

        {/* Desktop Nav links + CTA */}
        <div ref={linksRef} className="nav-links-desktop">
          {["Collections", "Atelier", "Commission"].map((link) => (
            <a
              key={link}
              data-nav-item
              href={`#${link.toLowerCase()}`}
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 300,
                fontSize: "12px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#C4BFB8",
                textDecoration: "none",
                transition: "color 0.3s ease",
                opacity: 0,
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#E5E1D8")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#C4BFB8")
              }
            >
              {link}
            </a>
          ))}

          <a
            data-nav-item
            href="#booking"
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "12px",
              letterSpacing: "0.1em",
              border: "1px solid #3B5C35",
              color: "#3B5C35",
              background: "transparent",
              padding: "10px 22px",
              borderRadius: 0,
              opacity: 0,
              textDecoration: "none",
              display: "inline-block",
              transition: "background 0.3s ease, color 0.3s ease",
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
            Book Appointment
          </a>
        </div>

        {/* Mobile hamburger button */}
        <button
          className="nav-hamburger"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          style={{
            background: "transparent",
            border: "none",
            padding: "8px",
            cursor: "pointer",
            flexDirection: "column",
            gap: "6px",
            alignItems: "flex-end",
          }}
        >
          <span
            style={{
              display: "block",
              width: "20px",
              height: "1px",
              backgroundColor: "#E5E1D8",
            }}
          />
          <span
            style={{
              display: "block",
              width: "14px",
              height: "1px",
              backgroundColor: "#E5E1D8",
            }}
          />
          <span
            style={{
              display: "block",
              width: "20px",
              height: "1px",
              backgroundColor: "#E5E1D8",
            }}
          />
        </button>
      </nav>

      {/* Mobile fullscreen overlay menu */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "#07070A",
          zIndex: 1001,          // must exceed nav z-index (1000) so close button sits above the bar
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",  // "all" is SVG-only; "auto" is correct for HTML
          transition: "opacity 0.35s ease",
          transform: menuOpen ? "translateY(0)" : "translateY(8px)",
        }}
      >
        {/* Close button */}
        <button
          aria-label="Close navigation menu"
          onClick={closeMenu}
          style={{
            position: "absolute",
            top: "20px",
            right: "24px",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontFamily: "var(--font-display)",
            fontSize: "32px",
            color: "#E5E1D8",
            lineHeight: 1,
            padding: "8px 12px",
            opacity: 0.8,
          }}
        >
          &#x00D7;
        </button>

        {/* Overlay nav links */}
        <nav
          aria-label="Mobile navigation"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "32px",
          }}
        >
          {["Collections", "Atelier", "Commission"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={closeMenu}
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "32px",
                color: "#E5E1D8",
                textDecoration: "none",
                letterSpacing: "0.1em",
              }}
            >
              {link}
            </a>
          ))}
          <a
            href="#booking"
            onClick={closeMenu}
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "32px",
              color: "#E5E1D8",
              textDecoration: "none",
              letterSpacing: "0.1em",
            }}
          >
            Book Appointment
          </a>
        </nav>
      </div>
    </>
  );
}
