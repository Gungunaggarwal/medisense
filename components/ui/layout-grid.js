"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export const LayoutGrid = ({ cards }) => {
  return (
    <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto gap-4 relative">
      {cards.map((card, i) => (
        <div key={i} className={card.className}>
          <motion.div
            className="relative overflow-hidden bg-white dark:bg-black rounded-xl h-full min-h-[300px] md:min-h-[400px] w-full"
            whileHover="hover"
            initial="initial"
          >
            <ImageComponent card={card} />
            <motion.div
              className="absolute inset-0 bg-black/60 z-10"
              variants={{
                initial: { opacity: 0.3 },
                hover: { opacity: 0.8 },
              }}
              transition={{ duration: 0.3 }}
            />
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
              {card.content}
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  );
};

const ImageComponent = ({ card }) => {
  return (
    <motion.img
      variants={{
        initial: { scale: 1 },
        hover: { scale: 1.05 },
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      src={card.thumbnail}
      alt="thumbnail"
      className="absolute inset-0 h-full w-full object-cover object-center"
    />
  );
};
