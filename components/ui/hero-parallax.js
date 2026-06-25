"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Link from "next/link";

export function HeroParallax({ products }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  // Parallax transforms for the 3 rows
  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 800]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -800]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.2, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [20, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-700, 200]),
    springConfig
  );

  // Split products into rows
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);

  return (
    <div
      ref={ref}
      style={{
        height: "250vh",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignSelf: "auto",
        perspective: "1000px",
        transformStyle: "preserve-3d",
      }}
    >
      <Header />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
      >
        {/* Row 1 — moves right */}
        <motion.div style={{ display: "flex", gap: "20px", marginBottom: "20px", flexDirection: "row" }}>
          {firstRow.map((product, i) => (
            <ProductCard product={product} translate={translateX} key={`row1-${i}`} />
          ))}
        </motion.div>

        {/* Row 2 — moves left */}
        <motion.div style={{ display: "flex", gap: "20px", marginBottom: "20px", flexDirection: "row-reverse" }}>
          {secondRow.map((product, i) => (
            <ProductCard product={product} translate={translateXReverse} key={`row2-${i}`} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function Header() {
  return (
    <div
      style={{
        maxWidth: "1280px",
        position: "relative",
        margin: "0 auto",
        padding: "160px 16px 80px",
        width: "100%",
      }}
    >
      <h1
        style={{
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          fontWeight: 900,
          color: "#ffffff",
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        Your Personal <br />
        <span style={{ color: "#4169e1" }}>Health Intelligence</span> <br />
        Platform
      </h1>
      <p
        style={{
          maxWidth: "640px",
          fontSize: "1.1rem",
          marginTop: "24px",
          color: "rgba(255,255,255,0.45)",
          lineHeight: 1.7,
          fontFamily: "'Inter', sans-serif",
        }}
      >
        Powered by 4 specialized AI agents — symptom analysis, report
        interpretation, drug interaction checks, and continuous health
        monitoring — all working together to give you clinical-grade insights
        instantly.
      </p>
    </div>
  );
}

function ProductCard({ product, translate }) {
  return (
    <motion.div
      style={{
        x: translate,
        position: "relative",
        flexShrink: 0,
        width: "400px",
        height: "280px",
        borderRadius: "12px",
        overflow: "hidden",
      }}
      whileHover={{ y: -12 }}
    >
      <Link
        href={product.link}
        style={{
          display: "block",
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        {/* Overlay on hover */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.0)",
            transition: "background 0.3s",
            zIndex: 10,
            borderRadius: "12px",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(0,0,0,0.4)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgba(0,0,0,0.0)")
          }
        />

        <img
          src={product.thumbnail}
          alt={product.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        />
      </Link>

      {/* Title bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "16px 20px",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)",
          zIndex: 15,
          borderRadius: "0 0 12px 12px",
        }}
      >
        <h3
          style={{
            color: "#fff",
            fontSize: "0.85rem",
            fontWeight: 600,
            letterSpacing: "0.02em",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          {product.title}
        </h3>
        {product.subtitle && (
          <p
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: "0.72rem",
              marginTop: "4px",
            }}
          >
            {product.subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}
