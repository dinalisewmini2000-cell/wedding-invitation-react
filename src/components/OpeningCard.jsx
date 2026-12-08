import React from "react";
import { Heart } from "lucide-react";
import FloatingFlowers from "./FloatingFlowers";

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
        {/* Delicate botanical line-art flowers matching the original */}
        <svg
          viewBox="0 0 220 220"
          className="w-52 h-52 text-[#e8d5c2] stroke-current fill-none absolute -left-10 top-12 pointer-events-none animate-sway"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M20 190 Q65 130 110 95" />
          <path d="M110 95 C90 65 115 40 135 62 C155 40 180 65 158 88 C182 105 162 135 135 120 C122 145 92 132 110 95 Z" />
          <path d="M65 130 C45 120 40 140 60 145" />
          <path d="M85 112 C75 95 95 90 98 108" />
        </svg>

        <svg
          viewBox="0 0 220 220"
          className="w-52 h-52 text-[#e8d5c2] stroke-current fill-none absolute -right-10 bottom-4 pointer-events-none animate-sway"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M200 200 Q155 145 115 115" />
          <path d="M115 115 C95 88 118 65 138 85 C158 65 180 88 160 110 C182 126 164 155 138 140 C125 164 96 150 115 115 Z" />
          <path d="M155 145 C175 138 178 158 158 162" />
        </svg>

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