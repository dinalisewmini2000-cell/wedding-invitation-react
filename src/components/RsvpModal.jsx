import React, { useState } from "react";
import { X, Check, Minus, Plus } from "lucide-react";

export default function RsvpModal({ isOpen, onClose, defaultName }) {
  const [name, setName] = useState(defaultName);
  const [status, setStatus] = useState(null); // "yes" | "no"
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!status) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 cursor-pointer"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <Check className="h-7 w-7 stroke-[2.5]" />
            </div>
            <h3 className="text-xl font-semibold text-[#633d25]">Thank you!</h3>
            <p className="mt-2 text-sm text-stone-500">
              We have received your confirmation. We look forward to seeing you
              on our special day!
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-full bg-[#834f30] px-8 py-2.5 text-sm font-medium text-white hover:bg-[#693d23] cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm}>
            <h3 className="text-xl font-semibold text-[#633d25]">
              Confirm your attendance
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-stone-500">
              Your presence would be an honor. Please RSVP so we can prepare the
              warmest welcome for you.
            </p>

            <div className="mt-5">
              <label className="block text-xs font-medium text-stone-600">
                Your name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-800 focus:border-[#834f30] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label className="block text-xs font-medium text-stone-600">
                Will you attend?
              </label>
              <div className="mt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setStatus("yes")}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition cursor-pointer ${
                    status === "yes"
                      ? "border-emerald-500 bg-emerald-50/40 text-emerald-800"
                      : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full ${
                      status === "yes"
                        ? "bg-emerald-500 text-white"
                        : "bg-stone-200 text-stone-500"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-medium">I will attend</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStatus("no")}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition cursor-pointer ${
                    status === "no"
                      ? "border-rose-400 bg-rose-50/40 text-rose-800"
                      : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full ${
                      status === "no"
                        ? "bg-rose-400 text-white"
                        : "bg-stone-200 text-stone-500"
                    }`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-medium">Sorry, I can't make it</span>
                </button>
              </div>
            </div>

            {status === "yes" && (
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-stone-700">
                    Number of guests (including you)
                  </p>
                  <p className="text-[11px] text-stone-400">Up to 2 people</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 text-stone-600 hover:bg-stone-100 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-4 text-center text-sm font-semibold text-stone-800">
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(2, g + 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 text-stone-600 hover:bg-stone-100 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {status && (
              <div className="mt-4">
                <label className="block text-xs font-medium text-stone-600">
                  Message to the couple
                </label>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Leave a note (optional)"
                  className="mt-1.5 w-full resize-none rounded-xl border border-stone-200 p-3 text-sm text-stone-800 focus:border-[#834f30] focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={!status}
              className="mt-5 w-full rounded-xl bg-[#834f30] py-3 text-sm font-medium text-white transition hover:bg-[#693d23] disabled:cursor-not-allowed disabled:bg-stone-300 cursor-pointer"
            >
              Confirm
            </button>
          </form>
        )}
      </div>
    </div>
  );
}