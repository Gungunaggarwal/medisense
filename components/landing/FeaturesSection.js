"use client";

import React from "react";
import { LayoutGrid } from "../ui/layout-grid";
import { motion } from "framer-motion";
import Link from "next/link";

export default function FeaturesSection() {
  return (
    <section
      id="features"
      style={{
        padding: "120px 24px",
        background: "#060a0f",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Section header */}
        <div className="reveal" style={{ marginBottom: "64px" }}>
          <p
            style={{
              color: "#4169e1",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              marginBottom: "14px",
            }}
          >
            FEATURES
          </p>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: "#f0f4ff",
              lineHeight: 1.1,
              maxWidth: "600px",
            }}
          >
            Everything you need for smart health decisions
          </h2>
        </div>

        <div className="h-[600px] w-full">
          <LayoutGrid cards={cards} />
        </div>
      </div>
    </section>
  );
}

// Hover animation variants for the content inside the cards
const textVariants = {
  initial: { y: 20, opacity: 0 },
  hover: { y: 0, opacity: 1 },
};

const SkeletonOne = () => {
  return (
    <div>
      <p style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="font-bold md:text-3xl text-xl text-white mb-2">
        AI Symptom Checker
      </p>
      
      {/* Details revealed on hover */}
      <motion.div variants={textVariants} transition={{ duration: 0.3, delay: 0.1 }}>
        <p style={{ fontFamily: "'Inter', sans-serif" }} className="font-normal text-sm md:text-base text-neutral-200 max-w-md mb-6">
          Describe your symptoms in plain language. Gemini AI provides an instant triage assessment, urgency scoring, and clear next steps — no medical jargon required.
        </p>
        <Link 
          href="/sign-in?callbackUrl=/symptom-checker"
          className="inline-block px-6 py-2 rounded-full bg-[#4169e1] hover:bg-[#5a7de8] text-white text-sm font-bold tracking-wide transition-colors"
        >
          TRY IT NOW
        </Link>
      </motion.div>
    </div>
  );
};

const SkeletonTwo = () => {
  return (
    <div>
      <p style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="font-bold md:text-3xl text-xl text-white mb-2">
        Report Decoder
      </p>
      <motion.div variants={textVariants} transition={{ duration: 0.3, delay: 0.1 }}>
        <p style={{ fontFamily: "'Inter', sans-serif" }} className="font-normal text-sm md:text-base text-neutral-200 max-w-sm mb-6">
          Upload PDFs or paste lab results to get plain-English explanations of every value. We'll tell you what's normal and what needs attention.
        </p>
        <Link 
          href="/sign-in?callbackUrl=/report-decoder"
          className="inline-block px-6 py-2 rounded-full bg-[#10b981] hover:bg-[#34d399] text-white text-sm font-bold tracking-wide transition-colors"
        >
          TRY IT NOW
        </Link>
      </motion.div>
    </div>
  );
};

const SkeletonThree = () => {
  return (
    <div>
      <p style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="font-bold md:text-3xl text-xl text-white mb-2">
        Health Risk Dashboard
      </p>
      <motion.div variants={textVariants} transition={{ duration: 0.3, delay: 0.1 }}>
        <p style={{ fontFamily: "'Inter', sans-serif" }} className="font-normal text-sm md:text-base text-neutral-200 max-w-sm mb-6">
          Input your vitals and lifestyle. Get a personalized risk assessment, predictive health scores, and an actionable wellness plan.
        </p>
        <Link 
          href="/sign-in?callbackUrl=/health-profile"
          className="inline-block px-6 py-2 rounded-full bg-[#a855f7] hover:bg-[#c084fc] text-white text-sm font-bold tracking-wide transition-colors"
        >
          TRY IT NOW
        </Link>
      </motion.div>
    </div>
  );
};

const SkeletonFour = () => {
  return (
    <div>
      <p style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="font-bold md:text-3xl text-xl text-white mb-2">
        Drug Safety Checker
      </p>
      <motion.div variants={textVariants} transition={{ duration: 0.3, delay: 0.1 }}>
        <p style={{ fontFamily: "'Inter', sans-serif" }} className="font-normal text-sm md:text-base text-neutral-200 max-w-md mb-6">
          Check dangerous interactions between any medications. See food warnings, timing advice, and side-effect profiles before it's too late.
        </p>
        <Link 
          href="/sign-in?callbackUrl=/medications"
          className="inline-block px-6 py-2 rounded-full bg-[#f43f5e] hover:bg-[#fb7185] text-white text-sm font-bold tracking-wide transition-colors"
        >
          TRY IT NOW
        </Link>
      </motion.div>
    </div>
  );
};

const cards = [
  {
    id: 1,
    content: <SkeletonOne />,
    className: "md:col-span-2",
    thumbnail: "/agent_symptom.png",
  },
  {
    id: 2,
    content: <SkeletonTwo />,
    className: "col-span-1",
    thumbnail: "/agent_report.png",
  },
  {
    id: 3,
    content: <SkeletonThree />,
    className: "col-span-1",
    thumbnail: "/agent_health.png",
  },
  {
    id: 4,
    content: <SkeletonFour />,
    className: "md:col-span-2",
    thumbnail: "/agent_drug.png",
  },
];
