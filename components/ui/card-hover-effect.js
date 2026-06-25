"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export const HoverEffect = ({ items, className }) => {
  let [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-10 ${className}`}
    >
      {items.map((item, idx) => (
        <div
          key={item?.name || idx}
          className="relative group block p-2 h-full w-full"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-[#4169e1]/20 block rounded-2xl"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.15 },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          <Card>
            {/* Stars */}
            <div style={{ display: "flex", gap: "3px", marginBottom: "14px" }}>
              {Array.from({ length: item.stars }).map((_, j) => (
                <svg
                  key={j}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="#4169e1"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>

            <CardDescription>"{item.text}"</CardDescription>

            <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/[0.05]">
              <div
                className="w-10 h-10 rounded-md flex items-center justify-center font-bold text-black"
                style={{ backgroundColor: item.color }}
              >
                {item.av}
              </div>
              <div>
                <p className="text-white font-bold text-sm tracking-wide">
                  {item.name}
                </p>
                <p className="text-white/40 text-xs mt-1">{item.role}</p>
              </div>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
};

export const Card = ({ className, children }) => {
  return (
    <div
      className={`rounded-2xl h-full w-full p-8 bg-[#0a0f1a] border border-white/[0.05] group-hover:border-[#4169e1]/50 transition-colors relative z-20 overflow-hidden flex flex-col justify-between ${className}`}
    >
      <div className="relative z-50 h-full flex flex-col justify-between">
        <div className="p-2 h-full flex flex-col justify-between">{children}</div>
      </div>
    </div>
  );
};

export const CardDescription = ({ className, children }) => {
  return (
    <p
      className={`text-white/75 tracking-wide leading-relaxed text-base mb-4 flex-grow ${className}`}
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {children}
    </p>
  );
};
