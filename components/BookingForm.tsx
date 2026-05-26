"use client";

import { useState } from "react";

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.service) return;
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid #1C1C22",
    padding: "12px 0",
    fontFamily: "var(--font-body)",
    fontWeight: 300,
    fontSize: "15px",
    color: "#E5E1D8",
    outline: "none",
    transition: "border-color 0.3s ease",
    boxSizing: "border-box",
    minHeight: "44px", // WCAG touch target minimum
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "var(--font-body)",
    fontWeight: 300,
    fontSize: "11px",
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    color: "#C4BFB8",
    display: "block",
    marginBottom: "6px",
  };

  return (
    <section
      id="booking"
      style={{
        background: "#0F0F14",
        padding: "100px 48px",
        borderTop: "1px solid #1C1C22",
      }}
    >
      <style>{`
        .booking-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px 64px;
        }
        .booking-full {
          grid-column: 1 / -1;
        }
        .booking-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid #1C1C22;
          padding: 12px 0;
          font-family: var(--font-body);
          font-weight: 300;
          font-size: 15px;
          color: #E5E1D8;
          outline: none;
          transition: border-color 0.3s ease;
          box-sizing: border-box;
          border-radius: 0;
          -webkit-appearance: none;
          appearance: none;
        }
        .booking-input:focus {
          border-bottom-color: #3B5C35;
        }
        .booking-input::placeholder {
          color: #3A3A3A;
        }
        .booking-input:-webkit-autofill,
        .booking-input:-webkit-autofill:hover,
        .booking-input:-webkit-autofill:focus,
        .booking-input:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0px 1000px #0F0F14 inset !important;
          -webkit-text-fill-color: #E5E1D8 !important;
          caret-color: #E5E1D8;
          transition: background-color 5000s ease-in-out 0s;
        }
        .booking-select {
          cursor: pointer;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236E6B66' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 4px center;
          padding-right: 24px;
        }
        .booking-select option {
          background: #0F0F14;
          color: #E5E1D8;
        }
        @media (max-width: 768px) {
          #booking {
            padding: 72px 24px !important;
          }
          .booking-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .booking-full {
            grid-column: 1 !important;
          }
        }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: "64px" }}>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: "11px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#3B5C35",
            margin: "0 0 12px",
          }}
        >
          Book an Appointment
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 400,
            color: "#E5E1D8",
            margin: 0,
            lineHeight: 1.1,
          }}
        >
          Begin your commission.
        </h2>
      </div>

      {submitted ? (
        /* Success state */
        <div
          style={{
            padding: "64px 0",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "1px",
              backgroundColor: "#3B5C35",
              marginBottom: "8px",
            }}
          />
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(22px, 3vw, 32px)",
              color: "#E5E1D8",
              fontWeight: 400,
              margin: 0,
            }}
          >
            Thank you, {form.name}.
          </p>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 300,
              fontSize: "15px",
              color: "#C4BFB8",
              margin: 0,
              lineHeight: 1.8,
              maxWidth: "480px",
            }}
          >
            Your request has been received. Our team will be in touch within
            two working days to arrange your appointment at the Mayfair atelier.
          </p>
        </div>
      ) : (
        /* Form */
        <div className="booking-grid">
          {/* Name */}
          <div>
            <label style={labelStyle}>Full Name *</label>
            <input
              className="booking-input"
              style={inputStyle}
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div>
            <label style={labelStyle}>Email Address *</label>
            <input
              className="booking-input"
              style={inputStyle}
              type="email"
              name="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          {/* Phone */}
          <div>
            <label style={labelStyle}>Phone Number</label>
            <input
              className="booking-input"
              style={inputStyle}
              type="tel"
              name="phone"
              placeholder="+44 000 000 0000"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          {/* Service */}
          <div>
            <label style={labelStyle}>Service *</label>
            <select
              className="booking-input booking-select"
              style={{ ...inputStyle, cursor: "pointer" }}
              name="service"
              value={form.service}
              onChange={handleChange}
            >
              <option value="" disabled>
                Select a service
              </option>
              <option value="bridal">Bridal Couture</option>
              <option value="bespoke">Bespoke Commission</option>
              <option value="occasion">Occasion Wear</option>
              <option value="rtw">Ready-to-Wear Consultation</option>
              <option value="menswear">Menswear</option>
              <option value="editorial">Editorial & Styling</option>
            </select>
          </div>

          {/* Message */}
          <div className="booking-full">
            <label style={labelStyle}>Tell us about your vision</label>
            <textarea
              className="booking-input"
              style={{
                ...inputStyle,
                resize: "none",
                height: "100px",
                paddingTop: "12px",
              }}
              name="message"
              placeholder="Describe what you have in mind..."
              value={form.message}
              onChange={handleChange}
            />
          </div>

          {/* Submit */}
          <div className="booking-full">
            <button
              type="button"
              onClick={handleSubmit}
              style={{
                background: "transparent",
                border: "1px solid #3B5C35",
                color: "#3B5C35",
                fontFamily: "var(--font-body)",
                fontWeight: 400,
                fontSize: "13px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "16px 48px",
                cursor: "pointer",
                transition: "background 0.3s ease, color 0.3s ease",
                borderRadius: 0,
                minHeight: "44px",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.background = "#3B5C35";
                (e.target as HTMLElement).style.color = "#E5E1D8";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.background = "transparent";
                (e.target as HTMLElement).style.color = "#3B5C35";
              }}
            >
              Request Appointment
            </button>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 300,
                fontSize: "12px",
                color: "#3A3A3A",
                marginTop: "16px",
              }}
            >
              * Required fields. Appointments by introduction only.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}