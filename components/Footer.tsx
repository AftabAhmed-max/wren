export default function Footer() {
  return (
    <footer
      className="footer-inner"
      style={{
        background: "#07070A",
        padding: "48px 48px 40px",
        borderTop: "1px solid #3B5C35",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        flexWrap: "wrap",
        gap: "32px",
      }}
    >
      {/* Left */}
      <div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "20px",
            letterSpacing: "0.2em",
            color: "#E5E1D8",
            fontWeight: 400,
            marginBottom: "8px",
          }}
        >
          WREN
        </div>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "13px",
            color: "#C4BFB8",
            margin: 0,
          }}
        >
          Oliver Wren, Mayfair, London
        </p>
      </div>

      {/* Right */}
      <div className="footer-right" style={{ textAlign: "right" }}>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "13px",
            color: "#C4BFB8",
            margin: "0 0 6px",
          }}
        >
          studio@oliverwren.com
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "13px",
            color: "#C4BFB8",
            margin: "0 0 24px",
          }}
        >
          @oliverwren
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "11px",
            color: "#3B3B3A",
            margin: 0,
          }}
        >
          &copy; 2025 Oliver Wren. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
