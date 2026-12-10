import { useState, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Send,
  Wand2,
  Heart,
  Volume2,
  Pause,
} from "lucide-react";
import {
  WEDDING_INFO,
  GALLERY_IMAGES,
  INITIAL_WISHES,
} from "./data/weddingData";
import RsvpModal from "./components/RsvpModal";
import WishesModal from "./components/WishesModal";

// November 2026 starts on Sunday (index 6 in Mo-Su grid)
const NOVEMBER_2026_DAYS = [
  null, null, null, null, null, null, 1,
  2, 3, 4, 5, 6, 7, 8,
  9, 10, 11, 12, 13, 14, 15,
  16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29,
  30, null, null, null, null, null, null,
];

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [isWishesModalOpen, setIsWishesModalOpen] = useState(false);

  // Guestbook state
  const [guestName, setGuestName] = useState(WEDDING_INFO.guestName);
  const [wishText, setWishText] = useState("");
  const [wishes, setWishes] = useState(INITIAL_WISHES);
  const [wishSaved, setWishSaved] = useState(false);

  // Music toggle (add an mp3 file to public/music.mp3 to enable audio)
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const prevSlide = () =>
    setActiveSlide((i) => (i === 0 ? GALLERY_IMAGES.length - 1 : i - 1));
  const nextSlide = () =>
    setActiveSlide((i) => (i === GALLERY_IMAGES.length - 1 ? 0 : i + 1));

  const handleSendWish = (e) => {
    e.preventDefault();
    if (!guestName.trim() || !wishText.trim()) return;
    const newWish = {
      id: Date.now(),
      name: guestName.trim(),
      date: new Date().toLocaleString("en-US"),
      message: wishText.trim(),
    };
    setWishes([newWish, ...wishes]);
    setWishText("");
    setWishSaved(true);
    setTimeout(() => setWishSaved(false), 4000);
  };

  const handleAddToCalendar = () => {
    const url =
      "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=Tharindu+%26+Prabuddhi+Wedding+Reception" +
      "&dates=20261127T033000Z/20261127T093000Z" +
      "&location=Vinrich+Lake+Resort+Piliyandala";
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="min-h-screen bg-[#FAF5EE] text-[#4A3B32]"
      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
    >
      {/* Optional background audio */}
      <audio ref={audioRef} src="/music.mp3" loop />

      <main className="mx-auto max-w-[640px] px-5 py-12 text-center">
        {/* 1. CEREMONY INFO & PARENTS */}
        <section className="space-y-8">
          <div>
            <p className="text-xs tracking-[0.25em] text-[#8C6248]">
              CEREMONY INFO
            </p>
            <h1
              className="mt-2 text-5xl text-[#8C6248]"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              Fonseka
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-8 pt-2 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="text-xs text-[#8A796D]">Mr. &amp; Mrs.</p>
              {WEDDING_INFO.groomParents.names.map((n) => (
                <p key={n} className="text-lg font-medium text-[#5A4638]">
                  {n}
                </p>
              ))}
              <p className="pt-1 text-xs leading-relaxed text-[#8A796D]">
                {WEDDING_INFO.groomParents.address}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-[#8A796D]">Mr. &amp; Mrs.</p>
              {WEDDING_INFO.brideParents.names.map((n) => (
                <p key={n} className="text-lg font-medium text-[#5A4638]">
                  {n}
                </p>
              ))}
              <p className="pt-1 text-xs leading-relaxed text-[#8A796D]">
                {WEDDING_INFO.brideParents.address}
              </p>
            </div>
          </div>

          <p className="pt-4 text-xs tracking-[0.2em] text-[#8C6248]">
            WE JOYFULLY ANNOUNCE
            <br />
            THE WEDDING OF OUR CHILDREN
          </p>

          <div className="space-y-3 pt-2">
            <div>
              <h2 className="text-2xl font-medium text-[#4A3B32] sm:text-3xl">
                {WEDDING_INFO.groom}
              </h2>
              <p className="mt-1 text-[11px] tracking-[0.2em] text-[#8A796D]">
                GROOM
              </p>
            </div>

            <p className="text-3xl text-[#8C6248]">&amp;</p>

            <div>
              <h2 className="text-2xl font-medium text-[#4A3B32] sm:text-3xl">
                {WEDDING_INFO.bride}
              </h2>
              <p className="mt-1 text-[11px] tracking-[0.2em] text-[#8A796D]">
                BRIDE
              </p>
            </div>
          </div>
        </section>

        {/* 2. PHOTO GALLERY CAROUSEL */}
        <section className="mt-20">
          <p className="mb-8 text-sm tracking-[0.15em] text-[#8A796D]">
            Photo Gallery
          </p>

          <div className="relative flex items-center justify-center py-4">
            <button
              onClick={prevSlide}
              aria-label="Previous photo"
              className="z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-stone-500 shadow hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="relative mx-4 h-[340px] w-[230px] sm:h-[380px] sm:w-[260px]">
              {GALLERY_IMAGES.map((src, idx) => {
                const offset =
                  (idx - activeSlide + GALLERY_IMAGES.length) %
                  GALLERY_IMAGES.length;

                let styleClass = "opacity-0 scale-75 pointer-events-none";
                if (offset === 0) {
                  styleClass = "z-10 opacity-100 scale-100 translate-x-0";
                } else if (offset === 1) {
                  styleClass =
                    "z-0 opacity-60 scale-90 translate-x-10 sm:translate-x-14";
                } else if (offset === GALLERY_IMAGES.length - 1) {
                  styleClass =
                    "z-0 opacity-60 scale-90 -translate-x-10 sm:-translate-x-14";
                }

                return (
                  <img
                    key={idx}
                    src={src}
                    alt={`Couple gallery ${idx + 1}`}
                    className={`absolute inset-0 h-full w-full rounded-2xl object-cover shadow-lg transition-all duration-500 ${styleClass}`}
                  />
                );
              })}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Next photo"
              className="z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-stone-500 shadow hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </section>

        {/* 3. RECEPTION INFO & CALENDAR */}
        <section className="mt-20 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl tracking-[0.2em] text-[#8C6248]">
              RECEPTION INFO
            </h3>
            <p className="text-xs tracking-[0.15em] text-[#8A796D]">
              THE RECEPTION WILL TAKE PLACE AT:
            </p>
            <p className="pt-2 text-2xl font-medium text-[#5A4638]">
              {WEDDING_INFO.reception.time}
            </p>
          </div>

          <div className="flex items-center justify-center gap-6 py-2 text-[#5A4638]">
            <span className="text-xs tracking-[0.2em] text-[#8A796D]">
              {WEDDING_INFO.reception.day}
            </span>
            <span className="border-x border-[#D8C9B8] px-6 text-4xl font-normal">
              {WEDDING_INFO.reception.date}
            </span>
            <span className="text-xs tracking-[0.2em] text-[#8A796D]">
              {WEDDING_INFO.reception.month}
            </span>
          </div>
          <p className="text-xl text-[#5A4638]">{WEDDING_INFO.reception.year}</p>

          {/* November 2026 Calendar Card */}
          <div className="mx-auto mt-6 max-w-xs rounded-2xl border border-[#EDE4D8] bg-white/70 p-6 shadow-sm">
            <p className="mb-4 text-sm font-medium text-[#5A4638]">
              November 2026
            </p>
            <div className="grid grid-cols-7 gap-y-3 text-xs text-[#8A796D]">
              {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                <div key={d} className="font-medium">
                  {d}
                </div>
              ))}
              {NOVEMBER_2026_DAYS.map((day, idx) => (
                <div
                  key={idx}
                  className="relative flex h-7 items-center justify-center text-[#5A4638]"
                >
                  {day === 27 ? (
                    <span className="relative flex items-center justify-center">
                      <Heart className="h-7 w-7 fill-[#8C6248] text-[#8C6248]" />
                      <span className="absolute text-[10px] font-semibold text-white">
                        27
                      </span>
                    </span>
                  ) : (
                    day || ""
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 pt-3">
            <button
              onClick={handleAddToCalendar}
              className="text-sm text-[#8A796D] underline-offset-4 hover:text-[#8C6248] hover:underline"
            >
              Add to Calendar
            </button>

            <button
              onClick={() => setIsRsvpOpen(true)}
              className="rounded-lg bg-[#8C6248] px-8 py-3 font-sans text-xs font-medium tracking-[0.15em] text-white shadow-sm transition hover:bg-[#734F39]"
            >
              CONFIRM ATTENDANCE
            </button>
          </div>
        </section>

        {/* 4. VENUE & MAP */}
        <section className="mt-24 space-y-4">
          <h3 className="text-xl tracking-[0.2em] text-[#8C6248]">
            WEDDING RECEPTION VENUE
          </h3>
          <p className="text-sm text-[#8A796D]">{WEDDING_INFO.venue.name}</p>

          <div className="overflow-hidden rounded-2xl border border-[#EDE4D8] shadow-sm">
            <iframe
              title="Wedding Venue Map"
              src={WEDDING_INFO.venue.mapsEmbedUrl}
              className="h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <a
            href={WEDDING_INFO.venue.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 pt-2 text-sm text-[#8C6248] hover:underline"
          >
            <Send className="h-3.5 w-3.5" />
            Get directions
          </a>
        </section>

        {/* 5. WEDDING DAY SCHEDULE */}
        <section className="mt-24">
          <h3 className="mb-10 text-xl tracking-[0.2em] text-[#8C6248]">
            WEDDING DAY SCHEDULE
          </h3>

          <div className="relative mx-auto max-w-xs space-y-10">
            {/* Vertical center line */}
            <div className="absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2 bg-[#D8C9B8]" />

            {WEDDING_INFO.schedule.map((item, idx) => (
              <div
                key={idx}
                className="relative grid grid-cols-2 items-center gap-8"
              >
                <span className="text-right text-sm text-[#8A796D]">
                  {item.time}
                </span>
                <span className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#8C6248]" />
                <span className="text-left text-base text-[#5A4638]">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 6. GUESTBOOK */}
        <section className="mt-24 text-left">
          <h3 className="mb-8 text-center text-xl tracking-[0.2em] text-[#8C6248]">
            GUESTBOOK
          </h3>

          <form
            onSubmit={handleSendWish}
            className="rounded-2xl border border-[#EDE4D8] bg-white p-5 shadow-sm font-sans"
          >
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Your name"
              required
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm text-stone-800 focus:border-[#8C6248] focus:outline-none"
            />

            <textarea
              rows={4}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="Enter your wishes*"
              required
              className="mt-3 w-full resize-none rounded-xl border border-stone-200 p-3.5 text-sm text-stone-800 focus:border-[#8C6248] focus:outline-none"
            />

            <div className="mt-3 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setIsWishesModalOpen(true)}
                title="Suggested wishes for you"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-500 transition hover:bg-rose-100"
              >
                <Wand2 className="h-4 w-4" />
              </button>

              <button
                type="submit"
                className="rounded-lg bg-[#8C6248] px-6 py-2.5 text-xs font-medium tracking-[0.12em] text-white transition hover:bg-[#734F39]"
              >
                SEND WISHES
              </button>
            </div>
          </form>

          {wishSaved && (
            <div className="mt-4 rounded-xl bg-[#EFE6DC] py-3 text-center font-sans text-xs text-[#6B4E3B]">
              Thank you! Your wish has been saved.
            </div>
          )}

          {/* Wishes List */}
          <div className="mt-6 space-y-4">
            {wishes.map((w) => (
              <div
                key={w.id}
                className="rounded-xl border border-[#EFE6DC] bg-white/60 p-5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-[#5A4638]">
                    {w.name}
                  </p>
                  <span className="font-sans text-[11px] text-[#A39386]">
                    {w.date}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#6E5C4F]">
                  {w.message}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-20 border-t border-[#EDE4D8] pt-10 pb-6 text-center">
          <p className="text-base text-[#8C6248]">
            Your presence would be the greatest gift we could receive!
          </p>
        </footer>
      </main>

      {/* FLOATING MUSIC BUTTON */}
      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#8C6248] text-white shadow-lg transition hover:bg-[#734F39]"
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4" />
        )}
      </button>

      {/* MODALS */}
      <RsvpModal
        isOpen={isRsvpOpen}
        onClose={() => setIsRsvpOpen(false)}
        defaultName={WEDDING_INFO.guestName}
      />
      <WishesModal
        isOpen={isWishesModalOpen}
        onClose={() => setIsWishesModalOpen(false)}
        onSelectWish={(text) => setWishText(text)}
      />
    </div>
  );
}