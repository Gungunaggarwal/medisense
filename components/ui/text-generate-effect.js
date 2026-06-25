"use client";
import { useEffect } from "react";
import { motion, stagger, useAnimate, useInView } from "framer-motion";

export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
}) => {
  const [scope, animate] = useAnimate();
  const isInView = useInView(scope, { once: true, margin: "-100px" });
  let wordsArray = words.split(" ");
  
  useEffect(() => {
    if (isInView) {
      animate(
        "span",
        {
          opacity: 1,
          filter: filter ? "blur(0px)" : "none",
        },
        {
          duration: duration ? duration : 1,
          delay: stagger(0.05), // faster stagger for better effect
        }
      );
    }
  }, [isInView, animate, filter, duration]);

  const renderWords = () => {
    return (
      <motion.div ref={scope}>
        {wordsArray.map((word, idx) => {
          return (
            <motion.span
              key={word + idx}
              style={{
                opacity: 0,
                filter: filter ? "blur(10px)" : "none",
              }}
              className="text-white opacity-0"
            >
              {word}{" "}
            </motion.span>
          );
        })}
      </motion.div>
    );
  };

  return (
    <div className={className} style={{ 
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 400,
      letterSpacing: "-0.02em",
      lineHeight: 1.4,
    }}>
      <div style={{ marginTop: "1rem" }}>
        <div style={{ color: "rgba(255, 255, 255, 0.85)" }}>
          {renderWords()}
        </div>
      </div>
    </div>
  );
};
