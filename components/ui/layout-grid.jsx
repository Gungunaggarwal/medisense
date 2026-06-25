"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const LayoutGrid = ({ cards }) => {
  return (
    <div className="w-full h-full grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto gap-4 relative">
      {cards.map((card, i) => (
        <div key={i} className={card.className}>
          <div className="relative overflow-hidden rounded-xl h-full w-full group">
            {/* The Image */}
            <BlurImage card={card} />
            
            {/* Hover overlay gradient */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

            {/* Always visible title (fades out slightly on hover or moves up) */}
            <div className="absolute bottom-6 left-6 z-20 transition-transform duration-300 group-hover:-translate-y-4 opacity-100 group-hover:opacity-0 pointer-events-none">
              <h3 className="text-2xl font-bold text-white drop-shadow-md">{card.title}</h3>
            </div>

            {/* Hover Content */}
            <div className="absolute inset-0 z-30 flex flex-col justify-end px-8 pb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto">
              {card.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const BlurImage = ({ card }) => {
  return (
    <img
      src={card.thumbnail}
      className="object-cover object-center absolute inset-0 h-full w-full transition duration-500 group-hover:scale-110"
      alt={card.title || "thumbnail"}
    />
  );
};
