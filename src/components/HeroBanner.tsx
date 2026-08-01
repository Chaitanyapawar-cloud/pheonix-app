"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeroBanner() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: "90vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* BackgroundS Image */}
      <Image
        src="/images/hero-bg.png"
        alt="Website Design"
        fill
        priority
        quality={80}
        style={{
          objectFit: "cover",
          zIndex: -2,
        }}
      />

      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
          zIndex: -1,
        }}
      />

      {/* Content */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
          padding: "40px 20px",
          color: "#fff",
        }}
      >
        <div style={{ maxWidth: "650px" }}>
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: 700,
              lineHeight: 1.2,
              marginBottom: "20px",
            }}
          >
            Grow Your Local Business with
            Professional Website 
            <br />
           
          </h1>

          <p
            style={{
              fontSize: "1.2rem",
              marginBottom: "30px",
              lineHeight: 1.8,
            }}
          >
            We create modern attactive websites  
            that help businesses attract more customers and grow online.
          </p>

          <div
            style={{
              display: "flex",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            <Link href="https://wa.me/8605388270?text=Hello%20I%20want%20to%20build%20a%20website%20for%20my%20business" target="_blank">
              <button
                style={{
                  padding: "14px 30px",
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                Get in touch
              </button>
            </Link>

            <Link href="/portfolio">
              <button
                style={{
                  padding: "14px 30px",
                  background: "transparent",
                  color: "#fff",
                  border: "2px solid white",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                View Portfolio
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}