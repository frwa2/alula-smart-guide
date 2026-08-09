import React from "react";

interface AlulaLogoProps {
  className?: string;
}

export const AlulaLogo: React.FC<AlulaLogoProps> = ({ className = "w-6 h-6" }) => {
  return (
    <svg
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Dark warm brown rounded background */}
      <rect width="500" height="500" rx="90" fill="#3B3029" />

      {/* Main Arch Outline */}
      <path
        d="M 92 440 V 210 A 158 158 0 0 1 408 210 V 440"
        stroke="#EFE3CF"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Top horizontal accent line */}
      <path
        d="M 138 112 H 362"
        stroke="#EFE3CF"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Stepped Nabataean tomb ornament */}
      <path
        d="M 150 135 H 200 V 158 H 232 V 178 H 250 V 205 M 350 135 H 300 V 158 H 268 V 178 H 250"
        stroke="#EFE3CF"
        strokeWidth="8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Short side bars above ALULA text */}
      <path
        d="M 96 228 H 142 M 358 228 H 404"
        stroke="#EFE3CF"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* ALULA Text */}
      <text
        x="250"
        y="280"
        fill="#EFE3CF"
        fontSize="56"
        fontWeight="900"
        fontFamily="'Cairo', system-ui, -apple-system, sans-serif"
        letterSpacing="2"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        ALULA
      </text>

      {/* Full horizontal line below ALULA text */}
      <path
        d="M 96 295 H 404"
        stroke="#EFE3CF"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Zigzag / Chevron pattern */}
      <path
        d="M 120 345 L 148 320 L 176 345 L 204 320 L 232 345 L 260 320 L 288 345 L 316 320 L 344 345 L 372 320 L 385 330"
        stroke="#EFE3CF"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bottom vertical tomb columns */}
      <path
        d="M 100 435 L 110 362 M 150 435 L 156 362 M 200 435 L 204 362 M 300 435 L 296 362 M 350 435 L 344 362 M 400 435 L 390 362"
        stroke="#EFE3CF"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Center tomb door and top notch */}
      <path
        d="M 215 435 V 390 A 35 35 0 0 1 285 390 V 435"
        stroke="#EFE3CF"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M 250 362 V 378"
        stroke="#EFE3CF"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  );
};
