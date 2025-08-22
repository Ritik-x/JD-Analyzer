import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

// Shake variants
const shakeVariants = [
  {
    shake: {
      x: [0, -2, 2, -1, 1, 0],
      transition: {
        duration: 0.8,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      },
    },
  },
  {
    shake: {
      x: [0, 1.5, -1.5, 2, -2, 0],
      transition: {
        duration: 1.2,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      },
    },
  },
  {
    shake: {
      x: [0, -1, 1, -2, 2, -1, 0],
      transition: {
        duration: 0.5,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      },
    },
  },
];

const getRandomVariant = () =>
  shakeVariants[Math.floor(Math.random() * shakeVariants.length)];
const getRandomDelay = () => Math.random() * 1.5;

// FuzzyWrapper component
const FuzzyWrapper = ({ children, baseIntensity = 0.3, className }) => {
  const canvasRef = useRef(null);
  const svgContainerRef = useRef(null);

  useEffect(() => {
    let animationFrameId;
    let isCancelled = false;

    const canvas = canvasRef.current;
    const svgContainer = svgContainerRef.current;

    if (!canvas || !svgContainer) return;
    if (canvas.cleanupFuzzy) canvas.cleanupFuzzy();

    const init = async () => {
      if (isCancelled) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const svgElement = svgContainer.querySelector("svg");
      if (!svgElement) return;

      await new Promise((resolve) => setTimeout(resolve, 100));

      const svgRect = svgElement.getBoundingClientRect();
      const svgWidth = svgRect.width || 800;
      const svgHeight = svgRect.height || 232;

      const offscreen = document.createElement("canvas");
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      offscreen.width = svgWidth;
      offscreen.height = svgHeight;

      const convertSvgToCanvas = () =>
        new Promise((resolve) => {
          const svgData = new XMLSerializer().serializeToString(svgElement);
          const img = new Image();
          const svgBlob = new Blob([svgData], {
            type: "image/svg+xml;charset=utf-8",
          });
          const url = URL.createObjectURL(svgBlob);

          img.onload = () => {
            offCtx.clearRect(0, 0, offscreen.width, offscreen.height);
            offCtx.drawImage(img, 0, 0, svgWidth, svgHeight);
            URL.revokeObjectURL(url);
            resolve();
          };

          img.src = url;
        });

      const horizontalMargin = 50;
      const verticalMargin = 50;
      canvas.width = svgWidth + horizontalMargin * 2;
      canvas.height = svgHeight + verticalMargin * 2;

      const fuzzRange = 20;

      const run = async () => {
        if (isCancelled) return;
        await convertSvgToCanvas();

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.translate(horizontalMargin, verticalMargin);

        for (let j = 0; j < svgHeight; j++) {
          const dx = Math.floor(
            baseIntensity * (Math.random() - 0.5) * fuzzRange
          );
          ctx.drawImage(offscreen, 0, j, svgWidth, 1, dx, j, svgWidth, 1);
        }

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        animationFrameId = window.requestAnimationFrame(run);
      };

      run();
      canvas.cleanupFuzzy = () => window.cancelAnimationFrame(animationFrameId);
    };

    init();

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(animationFrameId);
      if (canvas && canvas.cleanupFuzzy) canvas.cleanupFuzzy();
    };
  }, [baseIntensity]);

  return (
    <div className="relative">
      <div
        ref={svgContainerRef}
        className="absolute inset-0 opacity-0 pointer-events-none"
        style={{ zIndex: -1 }}
      >
        {children}
      </div>
      <canvas
        ref={canvasRef}
        className={className}
        style={{ display: "block" }}
      />
    </div>
  );
};

// Glitchy404 component
export const Glitchy404 = ({ width = 860, height = 232, color = "#fff" }) => {
  return (
    <FuzzyWrapper baseIntensity={0.4} className="cursor-pointer">
      <svg
        width={width}
        height={height}
        viewBox="0 0 500 150"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 404 */}
        <motion.text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="80"
          fontWeight="bold"
          fill={color}
          variants={getRandomVariant()}
          animate="shake"
          transition={{ delay: getRandomDelay() }}
        >
          404
        </motion.text>

        {/* Page Not Found */}
        <motion.text
          x="50%"
          y="85%"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="24"
          fill={color}
          variants={getRandomVariant()}
          animate="shake"
          transition={{ delay: getRandomDelay() }}
        >
          Page Not Found
        </motion.text>
      </svg>
    </FuzzyWrapper>
  );
};
