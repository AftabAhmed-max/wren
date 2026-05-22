"use client";

const PUBLICATIONS = [
  "British Vogue",
  "Harper's Bazaar UK",
  "The Sunday Times Style",
  "Tatler",
  "GQ UK",
  "AnOther Magazine",
  "i-D Magazine",
  "Wonderland",
  "Evening Standard Magazine",
  "Wallpaper",
];

const PUBLICATIONS_SHUFFLED = [
  "Tatler",
  "AnOther Magazine",
  "British Vogue",
  "Evening Standard Magazine",
  "i-D Magazine",
  "Harper's Bazaar UK",
  "Wallpaper",
  "The Sunday Times Style",
  "Wonderland",
  "GQ UK",
];

export default function Press() {
  const renderRow = (pubs: string[]) => (
    <>
      {pubs.map((pub, i) => (
        <span
          key={i}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "18px",
            color: "#C4BFB8",
            margin: "0 48px",
            whiteSpace: "nowrap",
            transition: "color 0.3s ease",
          }}
          onMouseEnter={(e) =>
            ((e.target as HTMLElement).style.color = "#E5E1D8")
          }
          onMouseLeave={(e) =>
            ((e.target as HTMLElement).style.color = "#C4BFB8")
          }
        >
          {pub}
        </span>
      ))}
    </>
  );

  return (
    <div
      style={{
        background: "#0F0F14",
        padding: "48px 0",
        borderTop: "1px solid #1C1C22",
        borderBottom: "1px solid #1C1C22",
        overflow: "hidden",
      }}
    >
      {/* Row 1 — left */}
      <div
        className="marquee-row"
        style={{ overflow: "hidden", marginBottom: "24px" }}
      >
        <div
          className="marquee-left"
          style={{
            display: "inline-flex",
            willChange: "transform",
          }}
        >
          {renderRow([...PUBLICATIONS, ...PUBLICATIONS])}
        </div>
      </div>

      {/* Row 2 — right */}
      <div
        className="marquee-row"
        style={{ overflow: "hidden" }}
      >
        <div
          className="marquee-right"
          style={{
            display: "inline-flex",
            willChange: "transform",
          }}
        >
          {renderRow([...PUBLICATIONS_SHUFFLED, ...PUBLICATIONS_SHUFFLED])}
        </div>
      </div>
    </div>
  );
}
