"use client";

import { motion } from "framer-motion";

export const TypewriterEffectSmooth = ({
  words,
  className,
  cursorClassName,
}) => {
  // Convert words to characters
  const wordsArray = words.map((word) => {
    return {
      ...word,
      text: word.text.split(""),
    };
  });

  const renderWords = () => {
    return (
      <div style={{ whiteSpace: "nowrap" }}>
        {wordsArray.map((word, idx) => {
          return (
            <div key={`word-${idx}`} className="inline-block">
              {word.text.map((char, index) => (
                <span
                  key={`char-${index}`}
                  className={word.className || "text-white"}
                >
                  {char}
                </span>
              ))}
              &nbsp;
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className={`flex items-center justify-center my-6 ${className || ""}`}>
      <motion.div
        className="overflow-hidden pb-2"
        initial={{
          width: "0%",
        }}
        whileInView={{
          width: "fit-content",
        }}
        transition={{
          duration: 2,
          ease: "linear",
          delay: 0.3,
        }}
        viewport={{ once: true }}
      >
        <div
          className="text-2xl sm:text-3xl md:text-4xl font-bold"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {renderWords()}
        </div>
      </motion.div>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        className={`block rounded-sm w-[4px] h-8 sm:h-10 md:h-12 bg-[#4169e1] ml-2 ${cursorClassName || ""}`}
      ></motion.span>
    </div>
  );
};
