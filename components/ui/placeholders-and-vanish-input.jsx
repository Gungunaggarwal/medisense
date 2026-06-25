"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function PlaceholdersAndVanishInput({
  placeholders,
  onChange,
  onSubmit,
  value,
  disabled,
}) {
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);
  const intervalRef = useRef(null);
  const [animating, setAnimating] = useState(false);
  const [internalValue, setInternalValue] = useState("");
  const inputRef = useRef(null);
  const canvasRef = useRef(null);
  const newDataRef = useRef([]);
  const [vanishing, setVanishing] = useState(false);

  // Use controlled value if provided, else internal
  const displayValue = value !== undefined ? value : internalValue;

  const startAnimation = () => {
    intervalRef.current = setInterval(() => {
      setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length);
    }, 3000);
  };

  const handleVisibilityChange = () => {
    if (document.visibilityState !== "visible" && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    } else if (document.visibilityState === "visible") {
      startAnimation();
    }
  };

  useEffect(() => {
    startAnimation();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [placeholders]);

  const draw = useCallback(() => {
    if (!inputRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    canvas.width = 800;
    canvas.height = 800;
    ctx.clearRect(0, 0, 800, 800);

    const computedStyles = getComputedStyle(inputRef.current);
    const fontSize = parseFloat(computedStyles.getPropertyValue("font-size"));

    ctx.font = `${fontSize * 2}px ${computedStyles.fontFamily}`;
    ctx.fillStyle = "#f0f4ff";
    ctx.fillText(displayValue, 16, 40);

    const imageData = ctx.getImageData(0, 0, 800, 800);
    const pixelData = imageData.data;
    const newData = [];

    for (let y = 0; y < 800; y++) {
      for (let x = 0; x < 800; x++) {
        const i = 4 * (y * 800 + x);
        if (
          pixelData[i] > 0 ||
          pixelData[i + 1] > 0 ||
          pixelData[i + 2] > 0
        ) {
          newData.push({
            x,
            y,
            color: [
              pixelData[i],
              pixelData[i + 1],
              pixelData[i + 2],
              pixelData[i + 3],
            ],
          });
        }
      }
    }

    newDataRef.current = newData.map(({ x, y, color }) => ({
      x,
      y,
      r: 1,
      color: `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${color[3] / 255})`,
    }));
  }, [displayValue]);

  useEffect(() => {
    if (!animating) {
      draw();
    }
  }, [displayValue, draw, animating]);

  const animate = (start) => {
    let pos = start;
    const animateFrame = () => {
      requestAnimationFrame(() => {
        const newArr = newDataRef.current
          .map((item) => {
            if (item.x < pos) {
              return {
                ...item,
                x: item.x + (Math.random() - 0.5) * 5,
                y: item.y + (Math.random() - 0.5) * 5,
                r: item.r - 0.04,
              };
            }
            return item;
          })
          .filter((item) => item.r > 0);

        newDataRef.current = newArr;

        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          if (ctx) {
            ctx.clearRect(0, 0, 800, 800);
            newArr.forEach(({ x: px, y: py, r, color }) => {
              ctx.beginPath();
              ctx.rect(px, py, r, r);
              ctx.fillStyle = color;
              ctx.fill();
            });
          }
        }

        pos += 8;

        if (newArr.length > 0) {
          animateFrame();
        } else {
          setVanishing(false);
          setAnimating(false);
        }
      });
    };

    animateFrame();
  };

  const vanishAndSubmit = () => {
    setAnimating(true);
    draw();

    // Make particles slightly larger so they are visible (r=2.5 instead of 1)
    newDataRef.current = newDataRef.current.map(item => ({...item, r: 2.5}));

    // Fire onSubmit immediately so the parent gets the value before we clear
    if (onSubmit) {
      const fakeEvent = {
        preventDefault: () => {},
        currentTarget: { querySelector: () => inputRef.current },
      };
      onSubmit(fakeEvent);
    }

    animate(0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!displayValue.trim() || animating) return;
    setVanishing(true);
    vanishAndSubmit();
  };

  const handleChange = (e) => {
    if (!animating) {
      if (value === undefined) setInternalValue(e.target.value);
      if (onChange) onChange(e);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !animating) {
      handleSubmit(e);
    }
  };

  return (
    <form
      className="w-full relative bg-[#0b1629]/80 border border-[rgba(255,255,255,0.08)] rounded-xl overflow-hidden shadow-[0_0_20px_rgba(65,105,225,0.05)] transition-shadow duration-300 focus-within:shadow-[0_0_30px_rgba(65,105,225,0.15)]"
      onSubmit={handleSubmit}
    >
      <canvas
        className={`absolute pointer-events-none text-base transform scale-50 top-[20%] left-2 origin-top-left pr-20 ${
          vanishing ? "opacity-100" : "opacity-0"
        }`}
        ref={canvasRef}
      />
      <input
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        ref={inputRef}
        value={displayValue}
        disabled={disabled}
        type="text"
        className={`w-full relative text-sm z-10 border-none bg-transparent text-[#f0f4ff] h-12 rounded-xl focus:outline-none focus:ring-0 pl-4 pr-20 placeholder:text-transparent ${
          vanishing ? "text-transparent" : ""
        } ${disabled ? "opacity-40 cursor-not-allowed" : ""}`}
      />
      <div className="absolute inset-0 flex items-center rounded-xl pointer-events-none">
        <AnimatePresence mode="wait">
          {!displayValue && (
            <motion.p
              initial={{ y: 5, opacity: 0 }}
              key={`current-placeholder-${currentPlaceholder}`}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.3, ease: "linear" }}
              className="text-sm font-normal text-[rgba(240,244,255,0.3)] pl-4 text-left w-[calc(100%-2rem)] truncate"
            >
              {placeholders[currentPlaceholder]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <button
        disabled={!displayValue || disabled}
        type="submit"
        className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full disabled:bg-[rgba(255,255,255,0.05)] bg-blue-600 hover:bg-blue-700 transition-colors flex items-center justify-center z-20"
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white h-4 w-4"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <motion.path
            d="M5 12l14 0"
            initial={{ strokeDasharray: "50%", strokeDashoffset: "50%" }}
            animate={{ strokeDashoffset: displayValue ? 0 : "50%" }}
            transition={{ duration: 0.3 }}
          />
          <path d="M13 18l6 -6" />
          <path d="M13 6l6 6" />
        </motion.svg>
      </button>
    </form>
  );
}
