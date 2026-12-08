import React, { useEffect, useRef, useState } from "react";
import {
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Navigation,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import OpeningCard from "./components/OpeningCard";
import FloatingFlowers from "./components/FloatingFlowers";
import { INVITATION_DATA } from "./data/invitationData";

const NOVEMBER_2026_DAYS = [
  null, null, null, null, null, null, 1,
  2, 3, 4, 5, 6, 7, 8,
  9, 10, 11, 12, 13, 14, 15,
  16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29,
  30, null, null, null, null, null, null,
];

const GALLERY_SLIDES = [
  {
    title: "Sunset Walk",
    caption: "By the shore together",
    bg: "from-[#f5cfa0] via-[#f7b28a] to-[#c48b7e]",
  },
  {
    title: "Hand in Hand",
    caption: "Warm breeze & golden light",
    bg: "from-[#d8e8f5] via-[#f5d3b0] to-[#c9967a]",
  },
];

const RELATIONS = ["All", "A friend", "A brother or sister", "A colleague"];
const CATEGORIES = ["All", "Short", "Heartfelt", "Formal", "Religious"];

export default function App() {
  const [isOpened, setIsOpened] = useState(false);

  const initialGuest =
    new URLSearchParams(window.location.search).get("to") ||
    INVITATION_DATA.defaultGuestName;

  // Gallery & music state
  const [slideIndex, setSlideIndex] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [musicOn]);

  // RSVP modal state
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [rsvpName, setRsvpName] = useState(initialGuest);
  const [attending, setAttending] = useState(true);
  const [guestCount, setGuestCount] = useState(1);
  const [rsvpNote, setRsvpNote] = useState("");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  // Guestbook & suggested wishes modal state
  const [wishName, setWishName] = useState(initialGuest);
  const [wishText, setWishText] = useState("");
  const [wishSavedBanner, setWishSavedBanner] = useState(false);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [selectedRelation, setSelectedRelation] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wishes, setWishes] = useState([
    {
      id: "seed-1",
      name: "Nawani ❤️",
      date: "11/24/2026, 7:37:52 AM",
      text: "Wishing you the most magical wedding day tomorrow, Prabuddhi & Tharindu! Even though I can't make it, I'll come see you two as soon as possible. May your life together always be filled with love, joy, and happiness.",
    },
  ]);

  if (!isOpened) {
    return (
      <OpeningCard
        groomName={INVITATION_DATA.groomShort}
        brideName={INVITATION_DATA.brideShort}
        dateLabel={INVITATION_DATA.dateLabel}
        guestName={initialGuest}
        welcomeMessage={INVITATION_DATA.welcomeMessage}
        onOpen={() => setIsOpened(true)}
      />
    );
  }

  const handleRsvpConfirm = (e) => {
    e.preventDefault();
    setRsvpSubmitted(true);
  };

  const handleSendWish = (e) => {
    e.preventDefault();
    if (!wishName.trim() || !wishText.trim()) return;
    const nowLabel = new Date().toLocaleString("en-US");
    setWishes((prev) => [
      {
        id: Date.now(),
        name: wishName.trim(),
        date: nowLabel,
        text: wishText.trim(),
      },
      ...prev,
    ]);
    setWishText("");
    setWishSavedBanner(true);
  };

  const filteredWishes = INVITATION_DATA.suggestedWishes.filter((item) => {
    const matchRel =
      selectedRelation === "All" || item.relations.includes(selectedRelation);
    const matchCat =
      selectedCategory === "All" || item.categories.includes(selectedCategory);
    return matchRel && matchCat;
  });

  const activeSlide = GALLERY_SLIDES[slideIndex];

  return (
    <div className="min-h-screen w-full bg-[#8e6044] py-4 px-2 sm:px-4 relative overflow-hidden">
      <FloatingFlowers />

      <main className="max-w-3xl mx-auto bg-[#fbf5ee] text-[#5c3923] rounded-md shadow-2xl overflow-hidden border border-[#ead9c6] divide-y divide-[#efe2d3] relative z-20">
        {/* 1. Ceremony Info & Announcement */}
        <section className="px-6 py-12 text-center bg-gradient-to-b from-[#fdf8f2] to-[#fbf3e8]">
          <p className="text-xs tracking-[0.25em] uppercase text-[#8b6247]">
            CEREMONY INFO
          </p>
          <p className="font-serif italic text-4xl sm:text-5xl text-[#7a4b2e] my-3">
            Fonseka
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-xl mx-auto mt-6 text-xs text-[#73523d]">
            <div>
              <p className="italic text-[#8b6247] mb-1">
                {INVITATION_DATA.parentsLeft.title}
              </p>
              {INVITATION_DATA.parentsLeft.parents.map((p) => (
                <p key={p} className="font-medium text-[#5c3923] leading-5">
                  {p}
                </p>
              ))}
              <p className="text-[11px] text-[#8b6247] mt-1">
                {INVITATION_DATA.parentsLeft.address}
              </p>
            </div>

            <div>
              <p className="italic text-[#8b6247] mb-1">
                {INVITATION_DATA.parentsRight.title}
              </p>
              {INVITATION_DATA.parentsRight.parents.map((p) => (
                <p key={p} className="font-medium text-[#5c3923] leading-5">
                  {p}
                </p>
              ))}
              <p className="text-[11px] text-[#8b6247] mt-1">
                {INVITATION_DATA.parentsRight.address}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8b6247]">
              WE JOYFULLY ANNOUNCE
            </p>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8b6247] mt-1">
              THE WEDDING OF OUR CHILDREN
            </p>

            <h2 className="font-serif text-2xl sm:text-3xl text-[#5c3923] mt-7">
              {INVITATION_DATA.groomFull}
            </h2>
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#9a7258] mt-1">
              GROOM
            </p>

            <p className="font-serif text-lg text-[#8b6247] my-4">&amp;</p>

            <h2 className="font-serif text-2xl sm:text-3xl text-[#5c3923]">
              {INVITATION_DATA.brideFull}
            </h2>
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#9a7258] mt-1">
              BRIDE
            </p>
          </div>
        </section>

        {/* 2. Photo Gallery */}
        <section className="px-6 py-12 text-center bg-[#fbf5ee]">
          <h3 className="font-serif text-2xl text-[#6b462e] mb-7">
            Photo Gallery
          </h3>

          <div className="relative max-w-md mx-auto flex items-center justify-center">
            <button
              type="button"
              onClick={() =>
                setSlideIndex((i) =>
                  i === 0 ? GALLERY_SLIDES.length - 1 : i - 1
                )
              }
              aria-label="Previous photo"
              className="w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow border border-[#e6d5c3] flex items-center justify-center text-[#5c3923] mr-3 cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              className={`w-64 sm:w-72 h-80 sm:h-96 rounded-2xl shadow-xl bg-gradient-to-b ${activeSlide.bg} p-5 flex flex-col justify-end text-white border-4 border-white`}
            >
              <div className="bg-black/25 backdrop-blur-[2px] rounded-xl p-3">
                <p className="font-serif text-lg">{activeSlide.title}</p>
                <p className="text-xs text-white/90">{activeSlide.caption}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setSlideIndex((i) => (i + 1) % GALLERY_SLIDES.length)
              }
              aria-label="Next photo"
              className="w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow border border-[#e6d5c3] flex items-center justify-center text-[#5c3923] ml-3 cursor-pointer shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 3. Reception Info & Calendar */}
        <section className="px-6 py-12 text-center bg-[#fbf5ee]">
          <p className="text-xs tracking-[0.22em] uppercase text-[#8b6247]">
            RECEPTION INFO
          </p>
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#9a7258] mt-1">
            THE RECEPTION WILL TAKE PLACE AT:
          </p>

          <p className="font-serif text-2xl text-[#5c3923] mt-4">
            {INVITATION_DATA.timeLabel}
          </p>

          <div className="mt-4 inline-flex items-center gap-4 text-xs tracking-[0.18em] uppercase text-[#7a5842]">
            <span>FRIDAY</span>
            <span className="font-serif text-2xl text-[#5c3923] px-2 border-x border-[#dcc7b2]">
              27
            </span>
            <span>NOVEMBER</span>
          </div>
          <p className="text-xs tracking-[0.2em] text-[#8b6247] mt-1">2026</p>

          {/* November 2026 Calendar Grid */}
          <div className="max-w-xs mx-auto mt-6 bg-[#f7efe4] border border-[#e8d7c5] rounded-xl p-4">
            <p className="font-serif text-sm text-[#5c3923] mb-3">
              November 2026
            </p>
            <div className="grid grid-cols-7 gap-1 text-[11px] text-[#8b6247] mb-2">
              {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-xs">
              {NOVEMBER_2026_DAYS.map((day, idx) => (
                <div
                  key={idx}
                  className={`h-7 flex items-center justify-center rounded-full ${
                    day === 27
                      ? "bg-[#b46a52] text-white font-semibold"
                      : "text-[#6b462e]"
                  }`}
                >
                  {day || ""}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-3">
            <a
              href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Tharindu+%26+Prabuddhi+Wedding&dates=20261127T033000Z/20261127T083000Z&location=Vinnrich+Lake+Resort+Piliyandala"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#7a4b2e] hover:underline"
            >
              <CalendarPlus className="w-3.5 h-3.5" />
              Add to Calendar
            </a>

            <button
              type="button"
              onClick={() => {
                setRsvpSubmitted(false);
                setRsvpOpen(true);
              }}
              className="px-7 py-2.5 rounded-lg bg-[#7a4b2e] hover:bg-[#623a22] text-white text-xs font-semibold tracking-[0.14em] uppercase shadow cursor-pointer"
            >
              CONFIRM ATTENDANCE
            </button>
          </div>
        </section>

        {/* 4. Wedding Reception Venue */}
        <section className="px-6 py-12 text-center bg-[#fbf5ee]">
          <p className="text-xs tracking-[0.22em] uppercase text-[#8b6247]">
            WEDDING RECEPTION VENUE
          </p>
          <p className="text-sm text-[#6b462e] mt-1 mb-6">
            {INVITATION_DATA.venueName}
          </p>

          <div className="max-w-xl mx-auto rounded-xl overflow-hidden border border-[#e2d0bc] shadow-sm bg-white">
            <iframe
              title="Vinnrich Lake Resort Map"
              src={INVITATION_DATA.mapsEmbedUrl}
              className="w-full h-64 border-0"
              loading="lazy"
            />
          </div>

          <div className="mt-4 flex items-center justify-center gap-5 text-xs">
            <a
              href={INVITATION_DATA.openMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#7a4b2e] hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open in Maps
            </a>
            <a
              href={INVITATION_DATA.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#7a4b2e] hover:underline"
            >
              <Navigation className="w-3.5 h-3.5" />
              Get directions
            </a>
          </div>
        </section>

        {/* 5. Wedding Day Schedule */}
        <section className="px-6 py-12 text-center bg-[#fbf5ee]">
          <p className="text-xs tracking-[0.22em] uppercase text-[#8b6247] mb-7">
            WEDDING DAY SCHEDULE
          </p>

          <div className="max-w-sm mx-auto space-y-5">
            {INVITATION_DATA.schedule.map((item, idx) => (
              <div
                key={item.time}
                className="grid grid-cols-[1fr_24px_1fr] items-center text-left"
              >
                <span className="text-right pr-3 text-xs font-medium text-[#7a4b2e]">
                  {item.time}
                </span>
                <div className="flex flex-col items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7a4b2e]" />
                  {idx < INVITATION_DATA.schedule.length - 1 && (
                    <span className="w-[1px] h-8 bg-[#d5beaa] mt-1" />
                  )}
                </div>
                <span className="pl-3 text-xs text-[#5c3923]">{item.title}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Guestbook */}
        <section className="px-6 py-12 bg-[#fbf5ee]">
          <p className="text-xs tracking-[0.22em] uppercase text-[#8b6247] text-center mb-6">
            GUESTBOOK
          </p>

          <form
            onSubmit={handleSendWish}
            className="max-w-xl mx-auto bg-[#f7efe4] border border-[#e7d6c3] rounded-xl p-5 space-y-3"
          >
            <input
              type="text"
              value={wishName}
              onChange={(e) => setWishName(e.target.value)}
              placeholder="Your name"
              className="w-full bg-white border border-[#e2d0bc] rounded-lg px-3.5 py-2.5 text-sm text-[#5c3923] focus:outline-none focus:border-[#7a4b2e]"
            />

            <textarea
              rows={3}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="Enter your wishes..."
              className="w-full bg-white border border-[#e2d0bc] rounded-lg px-3.5 py-2.5 text-sm text-[#5c3923] focus:outline-none focus:border-[#7a4b2e]"
            />

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setSuggestionsOpen(true)}
                aria-label="Suggested wishes"
                className="w-9 h-9 rounded-lg bg-white hover:bg-[#efe3d4] border border-[#dec8b0] text-[#7a4b2e] flex items-center justify-center cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
              </button>

              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#7a4b2e] hover:bg-[#623a22] text-white text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer"
              >
                SEND WISHES
              </button>
            </div>
          </form>

          {wishSavedBanner && (
            <div className="max-w-xl mx-auto mt-3 py-2 px-4 rounded-lg bg-[#f2e5d7] text-[#5c3923] text-xs text-center border border-[#e5d2be]">
              Thank you! Your wish has been saved.
            </div>
          )}

          <div className="max-w-xl mx-auto mt-6 space-y-3">
            {wishes.map((w) => (
              <div
                key={w.id}
                className="bg-white border border-[#efe2d3] rounded-xl p-4"
              >
                <div className="flex items-center justify-between text-[11px] text-[#8b6247] mb-1">
                  <span className="font-semibold text-[#5c3923]">{w.name}</span>
                  <span>{w.date}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#6b462e] leading-relaxed">
                  {w.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <audio ref={audioRef} src="/wedding-music.mp3" loop preload="none" />

      {/* Floating Audio Toggle (Bottom-Right like Video) */}
      <button
        type="button"
        onClick={() => setMusicOn((m) => !m)}
        aria-label="Toggle background music"
        className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#7a4b2e] hover:bg-[#623a22] text-white shadow-lg flex items-center justify-center cursor-pointer"
      >
        {musicOn ? (
          <Volume2 className="w-5 h-5" />
        ) : (
          <VolumeX className="w-5 h-5" />
        )}
      </button>

      {/* Confirm Attendance Modal */}
      {rsvpOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setRsvpOpen(false)}
              aria-label="Close RSVP modal"
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {rsvpSubmitted ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Thank you!
                </h3>
                <p className="text-xs text-gray-500 mt-2">
                  We have received your confirmation. We look forward to seeing
                  you on our special day!
                </p>
                <button
                  type="button"
                  onClick={() => setRsvpOpen(false)}
                  className="mt-6 px-6 py-2 rounded-lg bg-[#7a4b2e] text-white text-xs font-medium cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpConfirm} className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Confirm your attendance
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Your presence would be an honor. Please RSVP so we can
                    prepare the warmest welcome for you.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-700 mb-2">
                    Will you attend?
                  </p>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => setAttending(true)}
                      className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-xs font-medium cursor-pointer ${
                        attending
                          ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                          : "border-gray-200 text-gray-600"
                      }`}
                    >
                      <Check className="w-4 h-4" />I will attend
                    </button>

                    <button
                      type="button"
                      onClick={() => setAttending(false)}
                      className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-xs font-medium cursor-pointer ${
                        !attending
                          ? "border-[#7a4b2e] bg-[#fbf5ee] text-[#5c3923]"
                          : "border-gray-200 text-gray-600"
                      }`}
                    >
                      <X className="w-4 h-4" />
                      Sorry, I can&apos;t make it
                    </button>
                  </div>
                </div>

                {attending && (
                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <p className="text-xs font-medium text-gray-800">
                        Number of guests (including you)
                      </p>
                      <p className="text-[11px] text-gray-400">Up to 2 people</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setGuestCount((c) => Math.max(1, c - 1))
                        }
                        className="w-7 h-7 rounded border border-gray-300 flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-medium">{guestCount}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setGuestCount((c) => Math.min(2, c + 1))
                        }
                        className="w-7 h-7 rounded border border-gray-300 flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Message to the couple
                  </label>
                  <textarea
                    rows={3}
                    value={rsvpNote}
                    onChange={(e) => setRsvpNote(e.target.value)}
                    placeholder="Leave a note (optional)"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#7a4b2e] hover:bg-[#623a22] text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Suggested Wishes Modal */}
      {suggestionsOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 max-h-[82vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-semibold text-gray-900">
                Suggested wishes for you
              </h3>
              <button
                type="button"
                onClick={() => setSuggestionsOpen(false)}
                aria-label="Close suggested wishes"
                className="text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-2">
              {RELATIONS.map((rel) => (
                <button
                  key={rel}
                  type="button"
                  onClick={() => setSelectedRelation(rel)}
                  className={`px-3 py-1 rounded-full text-xs border cursor-pointer ${
                    selectedRelation === rel
                      ? "bg-[#7a4b2e] text-white border-[#7a4b2e]"
                      : "bg-gray-50 text-gray-700 border-gray-200"
                  }`}
                >
                  {rel}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-0.5 rounded text-[11px] border cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#f2e5d7] text-[#5c3923] border-[#7a4b2e] font-medium"
                      : "bg-white text-gray-500 border-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              {filteredWishes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setWishText(item.text);
                    setSuggestionsOpen(false);
                  }}
                  className="w-full text-left p-3 rounded-xl border border-gray-200 hover:border-[#7a4b2e] hover:bg-[#fbf5ee] text-xs sm:text-sm text-gray-700 cursor-pointer"
                >
                  {item.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}