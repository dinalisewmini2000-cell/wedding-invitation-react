import React from "react";

const PETALS = [
  { left: "6%", size: 14, duration: "14s", delay: "0s", color: "#e89a8d" },
  { left: "16%", size: 10, duration: "18s", delay: "-4s", color: "#f3b5a5" },
  { left: "28%", size: 16, duration: "16s", delay: "-9s", color: "#dfa090" },
  { left: "44%", size: 11, duration: "19s", delay: "-2s", color: "#f3b5a5" },
  { left: "62%", size: 15, duration: "15s", delay: "-7s", color: "#e89a8d" },
  { left: "76%", size: 12, duration: "17s", delay: "-11s", color: "#dfa090" },
  { left: "88%", size: 15, duration: "14s", delay: "-5s", color: "#e89a8d" },
  { left: "94%", size: 10, duration: "20s", delay: "-13s", color: "#f3b5a5" },
];

function Blossom({ size, color }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="5.5" r="3.5" fill={color} />
      <circle cx="18.2" cy="10" r="3.5" fill={color} />
      <circle cx="15.8" cy="17.2" r="3.5" fill={color} />
      <circle cx="8.2" cy="17.2" r="3.5" fill={color} />
      <circle cx="5.8" cy="10" r="3.5" fill={color} />
      <circle cx="12" cy="12" r="2.6" fill="#fff7ed" />
    </svg>
  );
}

export default function FloatingFlowers() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-10"
      aria-hidden="true"
    >
      {PETALS.map((p, idx) => (
        <div
          key={idx}
          className="absolute -top-6 animate-petal"
          style={{
            left: p.left,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        >
          <Blossom size={p.size} color={p.color} />
        </div>
      ))}
    </div>
  );
}