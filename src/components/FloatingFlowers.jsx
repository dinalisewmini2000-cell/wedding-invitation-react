import React from "react";

const PETALS = [
  { left: "6%", size: 20, duration: "14s", delay: "0s", color: "#f0a596" },
  { left: "16%", size: 15, duration: "18s", delay: "-4s", color: "#f7c2b4" },
  { left: "28%", size: 22, duration: "16s", delay: "-9s", color: "#e5a696" },
  { left: "44%", size: 16, duration: "19s", delay: "-2s", color: "#f7c2b4" },
  { left: "62%", size: 21, duration: "15s", delay: "-7s", color: "#f0a596" },
  { left: "76%", size: 17, duration: "17s", delay: "-11s", color: "#e5a696" },
  { left: "88%", size: 20, duration: "14s", delay: "-5s", color: "#f0a596" },
  { left: "94%", size: 15, duration: "20s", delay: "-13s", color: "#f7c2b4" },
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
      <circle cx="12" cy="5.5" r="3.6" fill={color} />
      <circle cx="18.2" cy="10" r="3.6" fill={color} />
      <circle cx="15.8" cy="17.2" r="3.6" fill={color} />
      <circle cx="8.2" cy="17.2" r="3.6" fill={color} />
      <circle cx="5.8" cy="10" r="3.6" fill={color} />
      <circle cx="12" cy="12" r="2.7" fill="#fff7ed" />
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
          className="absolute -top-8 animate-petal"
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