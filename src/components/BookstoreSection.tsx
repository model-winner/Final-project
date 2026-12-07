import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, Bookmark, RotateCw } from 'lucide-react';
import {
  BOOKSTORE_SHELVES,
  IMAGES,
  READING_NOTES,
} from '../data/bekuData';
import { EditorialImage } from './EditorialImage';
import { LineMask, Reveal } from './Reveal';

export function BookstoreSection() {
  const [selectedShelfId, setSelectedShelfId] = useState(
    BOOKSTORE_SHELVES[0].id
  );
  const [noteIndex, setNoteIndex] = useState(0);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const activeShelf =
    BOOKSTORE_SHELVES.find((shelf) => shelf.id === selectedShelfId) ??
    BOOKSTORE_SHELVES[0];

  const activeNote = READING_NOTES[noteIndex];
  const isSaved = savedIds.includes(activeNote.id);

  const handleTurnNote = () => {
    setNoteIndex((prev) => (prev + 1) % READING_NOTES.length);
  };

  const handleToggleSave = () => {
    setSavedIds((prev) =>
      prev.includes(activeNote.id)
        ? prev.filter((id) => id !== activeNote.id)
        : [...prev, activeNote.id]
    );
  };

  return (
    <section
      id="bookstore"
      className="scroll-mt-16 md:scroll-mt-20 py-20 sm:py-24 md:py-32 lg:py-40 bg-[#EAE3D5] text-[#25251F]"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14">
        {/* Folio Bar */}
        <Reveal>
          <div className="flex items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-[#D9CBB7] text-[10px] sm:text-[11px] md:text-xs tracking-[0.22em] uppercase text-[#78836A]">
            <span>Chapter IV · The Bookstore</span>
            <span className="hidden sm:inline text-[#795B43]">
              Independent Press &amp; Paper Goods
            </span>
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Left Column: Literary Heading & Table-of-Contents Shelf Index */}
          <div className="lg:col-span-6">
            <h2 className="font-serif text-[clamp(2.25rem,4.8vw,4.15rem)] font-normal leading-[1.06] text-[#25251F]">
              <LineMask>Shelves curated for</LineMask>
              <LineMask delay={0.08}>
                <em className="italic text-[#233C30]">curious afternoons.</em>
              </LineMask>
            </h2>

            <Reveal delay={0.1}>
              <p className="mt-5 sm:mt-6 max-w-xl text-[15px] md:text-[16px] leading-[1.82] text-[#25251F]/85">
                Inside the bungalow, tall teak bookcases line quiet corners
                bathed in garden light. Every title is handpicked—spanning South
                Asian fiction, translated poetry, queer voices, art monographs,
                and local zines you can browse over coffee or carry home.
              </p>
            </Reveal>

            {/* Interactive Literary Table of Contents */}
            <Reveal delay={0.14}>
              <div className="mt-10 sm:mt-12">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#795B43] pb-3">
                  Index of Shelves
                </p>

                <div
                  role="tablist"
                  aria-label="Bookstore curated shelves"
                  className="border-t border-[#D9CBB7]"
                >
                  {BOOKSTORE_SHELVES.map((shelf, index) => {
                    const isSelected = shelf.id === activeShelf.id;
                    return (
                      <button
                        key={shelf.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedShelfId(shelf.id)}
                        className={`w-full text-left py-4 border-b border-[#D9CBB7] flex items-center justify-between gap-4 transition-all duration-300 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233C30] ${
                          isSelected
                            ? 'text-[#233C30] pl-2'
                            : 'text-[#25251F]/70 hover:text-[#25251F] hover:pl-1.5'
                        }`}
                      >
                        <span className="flex items-baseline gap-3 sm:gap-4">
                          <span className="font-serif italic text-sm text-[#78836A] tabular-nums">
                            0{index + 1}
                          </span>
                          <span className="font-serif text-xl md:text-2xl leading-snug">
                            {shelf.title}
                          </span>
                        </span>

                        <ArrowRight
                          className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                            isSelected
                              ? 'opacity-100 translate-x-0 text-[#233C30]'
                              : 'opacity-0 -translate-x-2'
                          }`}
                          strokeWidth={1.5}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Curatorial Dossier Box */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeShelf.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-7 sm:mt-8 p-6 sm:p-7 md:p-9 bg-[#F4F0E7] border border-[#D9CBB7]"
                  >
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#78836A]">
                      {activeShelf.subtitle}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl md:text-3xl text-[#233C30]">
                      {activeShelf.title}
                    </h3>
                    <p className="mt-3 text-sm md:text-[15px] leading-[1.8] text-[#25251F]/85">
                      {activeShelf.description}
                    </p>
                    <div className="mt-5 sm:mt-6 pt-4 border-t border-[#D9CBB7] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#795B43]">
                      {activeShelf.highlights.map((highlight, idx) => (
                        <span
                          key={highlight}
                          className="inline-flex items-center gap-3"
                        >
                          <span>{highlight}</span>
                          {idx < activeShelf.highlights.length - 1 && (
                            <span aria-hidden="true" className="text-[#78836A]">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Arched-Window Portrait + Interactive Reading Table Note */}
          <div className="lg:col-span-6 lg:pl-8 space-y-8">
            <Reveal delay={0.1}>
              <EditorialImage
                src={IMAGES.bookstoreCorner}
                alt="Tall wooden bookshelves, literary paperbacks, and a sunlit reading chair beside an arched window"
                imgClassName="aspect-[4/5] sm:aspect-[3/4]"
                caption="The arched window reading corner—browse for an hour or carry a paperback home."
                parallax
              />
            </Reveal>

            {/* Interactive Reading Table Quote Flipper */}
            <Reveal delay={0.14}>
              <div className="bg-[#F4F0E7] border border-[#D9CBB7] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D9CBB7]">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#78836A]">
                    From the Reading Table · {noteIndex + 1} /{' '}
                    {READING_NOTES.length}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleSave}
                      aria-pressed={isSaved}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 border text-[11px] tracking-[0.12em] uppercase transition-colors min-h-[36px] ${
                        isSaved
                          ? 'bg-[#233C30] border-[#233C30] text-[#F4F0E7]'
                          : 'border-[#D9CBB7] text-[#795B43] hover:border-[#233C30] hover:text-[#233C30]'
                      }`}
                    >
                      <Bookmark
                        className="w-3.5 h-3.5"
                        strokeWidth={1.5}
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                      <span>
                        {isSaved ? 'Bookmarked' : 'Bookmark'}
                        {savedIds.length > 0 ? ` (${savedIds.length})` : ''}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleTurnNote}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#D9CBB7] text-[11px] tracking-[0.12em] uppercase text-[#25251F] hover:border-[#233C30] hover:text-[#233C30] transition-colors min-h-[36px]"
                    >
                      <RotateCw className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Turn Page</span>
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNote.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="pt-5 space-y-3"
                  >
                    <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#233C30]">
                      {activeNote.excerpt}
                    </p>
                    <p className="text-xs text-[#795B43]">
                      {activeNote.context}
                    </p>
                    <p className="pt-2 text-xs text-[#78836A]">
                      {activeNote.prompt}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
