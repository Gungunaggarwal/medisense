"use client";
import React, { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "framer-motion";

export function Button({
  borderRadius = "1.75rem",
  children,
  as: Component = "button",
  containerClassName,
  borderClassName,
  duration = 2000,
  className,
  animating,
  onClick,
  ...otherProps
}) {
  const [localAnimating, setLocalAnimating] = useState(false);
  const isAnimating = animating !== undefined ? animating : localAnimating;

  const handleClick = (e) => {
    if (animating === undefined) {
      setLocalAnimating(true);
      setTimeout(() => setLocalAnimating(false), duration);
    }
    if (onClick) onClick(e);
  };

  return (
    <Component
      className={`bg-transparent relative text-xl h-12 w-40 p-[1px] overflow-hidden ${containerClassName}`}
      style={{ borderRadius }}
      onClick={handleClick}
      {...otherProps}
    >
      <div
        className="absolute inset-0"
        style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}
      >
        <MovingBorder duration={duration} rx="30%" ry="30%" isAnimating={isAnimating}>
          <div
            className={`h-20 w-20 bg-[radial-gradient(#3b82f6_40%,transparent_60%)] ${borderClassName} transition-opacity duration-300 ${isAnimating ? 'opacity-[0.8]' : 'opacity-0'}`}
          />
        </MovingBorder>
      </div>

      <div
        className={`relative bg-slate-900/[0.8] border border-slate-800 backdrop-blur-xl text-white flex items-center justify-center w-full h-full text-sm font-semibold antialiased transition-colors hover:bg-slate-800/[0.9] ${className}`}
        style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}
      >
        {children}
      </div>
    </Component>
  );
}

export const MovingBorder = ({
  children,
  duration = 2000,
  isAnimating = false,
  rx,
  ry,
  ...otherProps
}) => {
  const pathRef = useRef(null);
  const progress = useMotionValue(0);
  const elapsed = useRef(0);

  useAnimationFrame((time, delta) => {
    if (!isAnimating) return;
    elapsed.current += delta;
    const length = pathRef.current?.getTotalLength();
    if (length) {
      const pxPerMillisecond = length / duration;
      progress.set((elapsed.current * pxPerMillisecond) % length);
    }
  });

  const x = useTransform(
    progress,
    (val) => pathRef.current?.getPointAtLength(val).x
  );
  const y = useTransform(
    progress,
    (val) => pathRef.current?.getPointAtLength(val).y
  );

  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="absolute h-full w-full"
        width="100%"
        height="100%"
        {...otherProps}
      >
        <rect
          fill="none"
          width="100%"
          height="100%"
          rx={rx}
          ry={ry}
          ref={pathRef}
        />
      </svg>
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          display: "inline-block",
          transform,
        }}
      >
        {children}
      </motion.div>
    </>
  );
};
