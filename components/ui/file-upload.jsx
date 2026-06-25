"use client";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

export const FileUpload = ({ onChange }) => {
  const [files, setFiles] = useState([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const fileInputRef = useRef(null);
  
  const isActive = isDragActive || isHovered;

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length > 0) {
      setFiles(droppedFiles);
      onChange && onChange(droppedFiles);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length > 0) {
      setFiles(selectedFiles);
      onChange && onChange(selectedFiles);
    }
  };

  return (
    <div
      onClick={handleClick}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full overflow-hidden rounded-lg p-10 cursor-pointer group flex flex-col items-center justify-center min-h-[16rem]"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.text,.pdf,image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Grid Background */}
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] z-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIxIiBjeT0iMSIgcj0iMSIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjIpIi8+Cjwvc3ZnPg==')] [background-size:20px_20px] opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Stacked Cards representing the drop zone */}
        <div className="relative w-24 h-24 mb-8">
          {/* Back card */}
          <motion.div
            layoutId="file-upload-back"
            animate={{
              y: isActive ? -20 : -10,
              x: isActive ? 20 : 10,
              rotate: isActive ? 10 : 5,
              opacity: isActive ? 1 : 0.6,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute inset-0 bg-blue-500/20 border border-blue-500/30 rounded-xl shadow-xl"
          />
          {/* Middle card */}
          <motion.div
            layoutId="file-upload-middle"
            animate={{
              y: isActive ? -10 : -5,
              x: isActive ? 10 : 5,
              rotate: isActive ? 5 : 2.5,
              opacity: isActive ? 1 : 0.8,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute inset-0 bg-blue-400/20 border border-blue-400/30 rounded-xl shadow-xl"
          />
          {/* Front card */}
          <motion.div
            layoutId="file-upload-front"
            animate={{
              y: 0,
              x: 0,
              rotate: 0,
              scale: isActive ? 1.05 : 1,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute inset-0 bg-[#0b1629] border border-[rgba(255,255,255,0.2)] rounded-xl shadow-2xl flex items-center justify-center"
          >
            <motion.svg
              animate={{
                y: isActive ? -5 : 0,
                color: isActive ? "#60a5fa" : "#94a3b8",
              }}
              className="w-8 h-8 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </motion.svg>
          </motion.div>
        </div>

        {/* Text */}
        <motion.p
          animate={{
            color: isActive ? "#bfdbfe" : "rgba(240,244,255,0.8)",
          }}
          className="text-base font-600 mb-1 z-10 relative"
        >
          {files.length > 0 ? `${files.length} file(s) selected` : "Drop your report file here or click to browse"}
        </motion.p>
        <p className="text-sm text-[rgba(240,244,255,0.4)] z-10 relative">
          .txt, .pdf, and images supported
        </p>
      </div>

      {/* Active state overlay glow */}
      <motion.div
        animate={{ opacity: isActive ? 1 : 0 }}
        className="absolute inset-0 bg-blue-500/5 rounded-lg pointer-events-none z-0 transition-opacity duration-300"
      />
    </div>
  );
};
