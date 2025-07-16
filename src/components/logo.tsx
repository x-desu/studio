import React from "react";

const Logo = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Asbae Logo"
  >
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" style={{ stopColor: "currentColor", stopOpacity: 0.4 }} />
        <stop offset="100%" style={{ stopColor: "currentColor", stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M50.0001 0L99.5001 100H82.8001L75.4001 80H24.6001L17.2001 100H0.500092L50.0001 0ZM33.6001 65C35.8456 65 37.9367 63.8346 39.2001 62C47.0783 55.4054 52.9218 55.4054 60.8001 62C62.0634 63.8346 64.1545 65 66.4001 65H71.1001L50.0001 15.6L28.9001 65H33.6001Z"
      fill="url(#logoGradient)"
    />
  </svg>
);

export default Logo;
