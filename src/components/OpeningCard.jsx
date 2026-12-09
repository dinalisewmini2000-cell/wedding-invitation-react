import React from "react";
import { Heart } from "lucide-react";
import FloatingFlowers from "./FloatingFlowers";

function BotanicalCorner({ className }) {
  return (
    <svg
      viewBox="0 0 260 260"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Main stem */}
      <path d="M24 236 C78 182, 128 134, 176 82" strokeWidth="1.3" />
      <path d="M98 158 C72 152, 54 166, 46 188 C68 190, 88 180, 98 158 Z" strokeWidth="1.2" />
      <path d="M126 130 C138 154, 160 162, 184 156 C176 134, 154 124, 126 130 Z" strokeWidth="1.2" />

      {/* Upper-center bloom */}
      <g transform="translate(172, 78)">
        <path d="M0 -8 C-14 -34, -44 -26, -34 2 C-54 12, -44 42, -16 32 C-18 56, 14 62, 20 36 C44 48, 62 22, 40 4 C58 -16, 36 -44, 12 -26 C8 -46, -16 -40, 0 -8 Z" strokeWidth="1.25" />
        <path d="M-4 -4 C-14 -18, -28 -14, -22 0" strokeWidth="1" />
        <path d="M6 -4 C18 -16, 30 -8, 22 4" strokeWidth="1" />
        <path d="M8 6 C22 14, 28 28, 14 28" strokeWidth="1" />
        <path d="M-4 8 C-14 20, -6 34, 6 26" strokeWidth="1" />
        <circle cx="2" cy="2" r="9" strokeWidth="1.1" />
        <circle cx="2" cy="2" r="3.5" strokeWidth="1" />
      </g>

      {/* Secondary bud */}
      <g transform="translate(66, 112) rotate(-28)">
        <path d="M0 -6 C-10 -22, -28 -16, -20 2 C-32 10, -24 28, -8 20 C-6 36, 14 36, 14 18 C30 22, 36 4, 20 -6 C28 -22, 10 -32, 0 -6 Z" strokeWidth="1.15" />
        <circle cx="0" cy="2" r="5" strokeWidth="1" />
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
    <div className="min-h-screen w-full bg-[#8e6044] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <FloatingFlowers />

      <div className="w-full max-w-[540px] min-h-[560px] bg-[#fbf5ee] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.28)] px-6 py-10 sm:px-11 sm:py-12 text-center border border-[#ead9c6] relative overflow-hidden flex flex-col justify-center z-20">
        {/* Left & bottom-right floral line art */}
        <BotanicalCorner className="w-60 h-60 text-[#e5d1bc] absolute -left-12 top-16 pointer-events-none animate-sway" />
        <BotanicalCorner className="w-60 h-60 text-[#e5d1bc] absolute -right-12 -bottom-10 scale-x-[-1] pointer-events-none animate-sway" />

        <div className="relative z-10">
          <div className="mx-auto mb-5 w-10 h-10 rounded-full bg-[#7a492b] text-white flex items-center justify-center shadow-sm">
            <Heart className="w-4 h-4 fill-current" />
          </div>

          <h1 className="font-serif text-[28px] sm:text-[34px] font-normal text-[#6b442b] leading-snug">
            {groomName}
          </h1>
          <p className="font-serif text-sm text-[#8d6449] my-1">&amp;</p>
          <h2 className="font-serif text-[28px] sm:text-[34px] font-normal text-[#6b442b] leading-snug">
            {brideName}
          </h2>

          <div className="my-4 flex items-center justify-center gap-2.5 text-xs text-[#7d5b45]">
            <span className="h-[1px] w-8 bg-[#d5beaa]" />
            <span>{dateLabel}</span>
            <span className="h-[1px] w-8 bg-[#d5beaa]" />
          </div>

          <p className="text-xs sm:text-sm text-[#8d6449] mb-2">
            Cordially Invites
          </p>
          <div className="inline-block bg-[#f2e5d7] text-[#5c3923] font-medium text-xs sm:text-sm px-4 py-1.5 rounded-md mb-4 border border-[#e6d3be]">
            {guestName}
          </div>

          <p className="text-xs sm:text-[13px] text-[#856048] max-w-md mx-auto leading-relaxed mb-6">
            {welcomeMessage}
          </p>

          <button
            type="button"
            onClick={onOpen}
            className="px-7 py-2 rounded-full bg-[#7a492b] hover:bg-[#61381f] text-white text-xs sm:text-sm font-medium transition cursor-pointer shadow-sm"
          >
            Open
          </button>
        </div>
      </div>
    </div>
  );
}