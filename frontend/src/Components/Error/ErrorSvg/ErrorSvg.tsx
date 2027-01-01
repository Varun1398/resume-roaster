import React from "react";

const ErrorSvg = () => {
  return (
    <svg
      width="180"
      height="158"
      viewBox="0 0 160 140"
      fill="none"
      aria-hidden="true"
    >
      {/* Background */}
      <circle cx="80" cy="70" r="62" fill="currentColor" opacity={0.04} />

      <circle
        cx="80"
        cy="70"
        r="48"
        stroke="currentColor"
        opacity={0.12}
        strokeDasharray="4 5"
      />

      {/* Resume */}
      <g
        transform="rotate(-10 80 70)"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Document outline */}
        <path d="M49 25 H91 L111 45 V110 Q111 115 106 115 H49 Q44 115 44 110 V30 Q44 25 49 25 Z" />

        {/* Folded corner */}
        <path d="M91 25 V45 H111" />

        {/* Document text */}
        <path d="M57 43 H79 M57 52 H95" opacity={0.4} />

        {/* Eyes */}
        <path d="M60 70 L69 79 M69 70 L60 79 M86 70 L95 79 M95 70 L86 79" />

        {/* Sad expression */}
        <path d="M70 96 Q78 87 86 96" />
      </g>

      {/* Decorative elements */}
      <path
        d="M126 17 V31 M119 24 H133 M22 92 V102 M17 97 H27"
        stroke="currentColor"
        opacity={0.5}
        strokeWidth={1.5}
        strokeLinecap="round"
      />

      <circle cx="133" cy="94" r="3" fill="currentColor" opacity={0.4} />
    </svg>
  );
};

export default ErrorSvg;
