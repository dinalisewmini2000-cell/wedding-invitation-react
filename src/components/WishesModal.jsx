import React, { useState } from "react";
import { X } from "lucide-react";
import { INVITATION_DATA } from "../data/invitationData";

export default function WishesModal({ isOpen, onClose, onSelectWish }) {
  const [selectedRel, setSelectedRel] = useState(
    INVITATION_DATA.relationships[0]
  );
  const [selectedCat, setSelectedCat] = useState("All");

  if (!isOpen) return null;

  const filteredWishes = INVITATION_DATA.suggestedWishes.filter((item) => {
    const matchRel = item.relations.includes(selectedRel);
    const matchCat =
      selectedCat === "All" || item.categories.includes(selectedCat);
    return matchRel && matchCat;
  });

  const displayWishes =
    filteredWishes.length > 0
      ? filteredWishes
      : INVITATION_DATA.suggestedWishes.filter(
          (item) =>
            selectedCat === "All" || item.categories.includes(selectedCat)
        );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]">
      <div className="relative flex max-h-[80vh] w-full max-w-md flex-col rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#633d25]">
            Suggested wishes for you
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Relationship Pills */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {INVITATION_DATA.relationships.map((rel) => (
            <button
              key={rel}
              type="button"
              onClick={() => setSelectedRel(rel)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                selectedRel === rel
                  ? "border-[#834f30] bg-[#f4e8da] text-[#633d25]"
                  : "border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
              }`}
            >
              {rel}
            </button>
          ))}
        </div>

        {/* Category Tabs */}
        <div className="mt-2 flex gap-2 overflow-x-auto border-b border-stone-100 pb-3 no-scrollbar">
          {INVITATION_DATA.wishCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs transition cursor-pointer ${
                selectedCat === cat
                  ? "border border-[#834f30] bg-white font-medium text-[#834f30]"
                  : "text-stone-500 hover:bg-stone-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Wish Cards */}
        <div className="mt-4 space-y-3 overflow-y-auto pr-1">
          {displayWishes.map((wish) => (
            <button
              key={wish.id}
              type="button"
              onClick={() => {
                onSelectWish(wish.text);
                onClose();
              }}
              className="w-full rounded-xl border border-stone-200 p-4 text-left text-sm leading-relaxed text-stone-700 transition hover:border-[#834f30] hover:bg-[#fcf6ef] cursor-pointer"
            >
              {wish.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}