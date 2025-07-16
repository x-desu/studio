import React from "react";

const Logo = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Asbae Revamp Logo"
  >
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: "currentColor", stopOpacity: 0.8 }} />
        <stop offset="100%" style={{ stopColor: "currentColor", stopOpacity: 0.4 }} />
      </linearGradient>
    </defs>
    <path
      d="M20 90 L40 10 H60 L80 90 M10 60 Q50 40 90 60"
      stroke="url(#logoGradient)"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M16 87 L38 13 H59 L79 87 M8 60 Q50 40 92 60"
      stroke="currentColor"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      style={{ opacity: 0.1 }}
    />
    <path
      d="M20 90 L40 10 H60 L80 90 M10 60 Q50 40 90 60"
      stroke="rgba(0,0,0,0.2)"
      strokeWidth="22"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      style={{ filter: "blur(2px)", opacity: 0.2 }}
    />
  </svg>
);


export default Logo;
