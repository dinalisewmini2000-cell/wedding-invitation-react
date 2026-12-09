import React from "react";
import { Heart } from "lucide-react";
import FloatingFlowers from "./FloatingFlowers";

function TwinRingDivider() {
  return (
    <div className="my-3.5 flex items-center justify-center gap-2.5 text-[#c8ad98]">
      <span className="h-[1px] w-10 bg-[#dfd0c2]" />
      <svg
        width="22"
        height="18"
        viewBox="0 0 28 22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        {/* Top crown/gem */}
        <path d="M14 2.5 L15.5 4.3 L14 6 L12.5 4.3 Z" fill="currentColor" stroke="none" />
        <line x1="14" y1="6" x2="14" y2="7.5" strokeWidth="1.4" />
        {/* Interlocking rings */}
        <circle cx="11.2" cy="13.2" r="5.6" />
        <circle cx="16.8" cy="13.2" r="5.6" />
      </svg>
      <span className="h-[1px] w-10 bg-[#dfd0c2]" />
    </div>
  );
}

function LeftBotanicalArt({ className }) {
  return (
    <svg
      viewBox="0 0 260 300"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M24 282 C40 228, 56 178, 80 132" strokeWidth="1.15" />
      <path d="M52 212 C28 208, 14 222, 10 242 C28 244, 44 232, 52 212 Z" strokeWidth="1.1" />
      <path d="M64 170 C86 174, 100 190, 102 210 C84 208, 70 194, 64 170 Z" strokeWidth="1.1" />
      <g transform="translate(112, 98)">
        <path
          d="M0 -18 C-28 -58, -76 -42, -56 4 C-86 24, -66 74, -22 54 C-20 88, 26 92, 32 54 C68 68, 92 26, 58 0 C84 -28, 48 -68, 14 -40 C10 -66, -22 -56, 0 -18 Z"
          strokeWidth="1.2"
        />
        <path d="M-8 -12 C-26 -34, -50 -24, -38 2" strokeWidth="0.95" />
        <path d="M10 -12 C28 -34, 50 -18, 36 4" strokeWidth="0.95" />
        <path d="M16 12 C38 24, 48 46, 24 44" strokeWidth="0.95" />
        <path d="M-8 14 C-24 36, -12 58, 8 46" strokeWidth="0.95" />
        <ellipse cx="4" cy="4" rx="14" ry="12" strokeWidth="1.05" />
        <circle cx="4" cy="4" r="4.5" strokeWidth="0.95" />
      </g>
    </svg>
  );
}

function RightCornerArt({ className }) {
  return (
    <svg
      viewBox="0 0 240 210"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M214 202 C174 176, 142 146, 114 116" strokeWidth="1.1" />
      <path d="M168 170 C174 188, 192 196, 210 192 C202 176, 186 168, 168 170 Z" strokeWidth="1.05" />
      <path d="M142 146 C122 152, 112 166, 114 184 C130 180, 140 166, 142 146 Z" strokeWidth="1.05" />
      <g transform="translate(148, 122)">
        <path
          d="M0 -14 C-22 -42, -56 -28, -42 4 C-62 18, -46 52, -16 38 C-14 64, 20 66, 24 38 C50 48, 66 18, 42 2 C60 -18, 34 -48, 10 -28 C6 -48, -16 -40, 0 -14 Z"
          strokeWidth="1.15"
        />
        <path d="M-6 -8 C-18 -22, -34 -14, -26 2" strokeWidth="0.9" />
        <path d="M8 -8 C22 -22, 36 -10, 26 4" strokeWidth="0.9" />
        <circle cx="2" cy="2" r="10" strokeWidth="1" />
      </g>
    </svg>
  );
}

export default function OpeningCard({
  groomName,
  brideName,
  dateLabel,
  guestName,
  welcomeMessage,
  onOpen,
}) {
  return (
    <div className="min-h-screen w-full bg-[#9a694b] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <FloatingFlowers />

      <div className="w-full max-w-[560px] bg-[#fcf6ef] rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.3)] px-7 py-8 sm:px-11 sm:py-9 text-center border border-[#efe2d4] relative overflow-hidden flex flex-col justify-center z-20">
        <LeftBotanicalArt className="w-56 h-64 text-[#e8d6c4] absolute -left-8 top-12 pointer-events-none animate-sway" />
        <RightCornerArt className="w-52 h-48 text-[#e8d6c4] absolute -right-4 -bottom-3 pointer-events-none animate-sway" />

        <div className="relative z-10">
          <div className="relative mx-auto mb-4 w-11 h-11 rounded-full bg-[#834f30] text-white flex items-center justify-center shadow-md overflow-hidden animate-heart-wave">
            <Heart className="w-4 h-4 fill-current relative z-10" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-shine"
            />
          </div>

          <h1 className="font-serif text-[32px] sm:text-[38px] font-normal text-[#633d25] leading-[1.15] tracking-[-0.01em]">
            {groomName}
          </h1>
          <p className="font-serif text-[14px] text-[#9b7258] my-1">&amp;</p>
          <h2 className="font-serif text-[32px] sm:text-[38px] font-normal text-[#633d25] leading-[1.15] tracking-[-0.01em]">
            {brideName}
          </h2>

          <TwinRingDivider />

          <p className="font-serif text-[15px] sm:text-[16px] text-[#7c563e] mb-2.5">
            {dateLabel}
          </p>

          <p className="text-[13.5px] sm:text-[14.5px] text-[#a97f65] mb-2">
            Cordially Invites
          </p>

          <div className="inline-block bg-[#f4e8da] text-[#633d25] font-medium text-[14px] sm:text-[15px] px-4 py-1.5 rounded-md mb-3.5 border border-[#eadbc9]">
            {guestName}
          </div>

          <p className="text-[13px] sm:text-[14px] text-[#a67c62] max-w-[440px] mx-auto leading-[1.6] mb-5">
            {welcomeMessage ? (
              <>
                {welcomeMessage}{" "}
                <span aria-hidden="true" className="inline-block">
                  💍 🤎
                </span>
              </>
            ) : (
              <>
                To our dear ones, you are cordially invited to our wedding{" "}
                <span aria-hidden="true" className="inline-block">
                  💍
                </span>{" "}
                Your presence and blessings will make our day even more special{" "}
                <span aria-hidden="true" className="inline-block">
                  🤎
                </span>
              </>
            )}
          </p>

          <button
            type="button"
            onClick={onOpen}
            className="relative overflow-hidden px-8 py-2 rounded-full bg-[#834f30] hover:bg-[#693d23] text-white text-[14px] font-medium transition cursor-pointer shadow-md"
          >
            <span className="relative z-10">Open</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shine"
            />
          </button>
        </div>
      </div>
    </div>
  );
}