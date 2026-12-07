import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_FRAMES, GalleryFrame } from '../data/bekuData';
import { LineMask, Reveal } from './Reveal';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeFrame: GalleryFrame | null =
    activeIndex !== null ? GALLERY_FRAMES[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_FRAMES.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_FRAMES.length) % GALLERY_FRAMES.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const showPrevious = () => {
    setActiveIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + GALLERY_FRAMES.length) % GALLERY_FRAMES.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_FRAMES.length
    );
  };

  return (
    <section
      id="gallery"
      className="scroll-mt-16 md:scroll-mt-20 py-20 sm:py-24 md:py-32 lg:py-40 bg-[#EAE3D5] text-[#25251F]"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14">
        {/* Folio Bar */}
        <Reveal>
          <div className="flex items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-[#D9CBB7] text-[10px] sm:text-[11px] md:text-xs tracking-[0.22em] uppercase text-[#78836A]">
            <span>Chapter VI · Visual Journal</span>
            <span className="hidden sm:inline text-[#795B43]">
              Select any plate to inspect
            </span>
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-12 md:mt-16 flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          <h2 className="font-serif text-[clamp(2.25rem,4.8vw,4.15rem)] font-normal leading-[1.06] text-[#25251F] max-w-2xl">
            <LineMask>Light, timber, foliage</LineMask>
            <LineMask delay={0.08}>
              <em className="italic text-[#233C30]">&amp; quiet hours.</em>
            </LineMask>
          </h2>
          <Reveal delay={0.1}>
            <p className="text-sm text-[#795B43] max-w-xs leading-relaxed">
              Six frames across the veranda, pastry counter, courtyard, and
              evening reading room.
            </p>
          </Reveal>
        </div>

        {/* Staggered Exhibition Wall (clean 2-col tablet/desktop rhythm, balanced mobile pacing) */}
        <div className="mt-10 sm:mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-9 sm:gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="md:col-span-6 space-y-9 sm:space-y-12 lg:space-y-16">
            <Reveal>
              <GalleryCard
                frame={GALLERY_FRAMES[0]}
                aspectClass="aspect-[16/10]"
                onOpen={() => setActiveIndex(0)}
              />
            </Reveal>

            <Reveal delay={0.06}>
              <GalleryCard
                frame={GALLERY_FRAMES[3]}
                aspectClass="aspect-[4/5] sm:aspect-[3/4]"
                onOpen={() => setActiveIndex(3)}
              />
            </Reveal>

            <Reveal delay={0.08}>
              <GalleryCard
                frame={GALLERY_FRAMES[4]}
                aspectClass="aspect-[4/3]"
                onOpen={() => setActiveIndex(4)}
              />
            </Reveal>
          </div>

          {/* Right Column staggered neatly on tablet/desktop */}
          <div className="md:col-span-6 md:pt-16 space-y-9 sm:space-y-12 lg:space-y-16">
            <Reveal delay={0.05}>
              <GalleryCard
                frame={GALLERY_FRAMES[1]}
                aspectClass="aspect-[4/5] sm:aspect-[3/4]"
                onOpen={() => setActiveIndex(1)}
              />
            </Reveal>

            <Reveal delay={0.08}>
              <GalleryCard
                frame={GALLERY_FRAMES[2]}
                aspectClass="aspect-[4/3]"
                onOpen={() => setActiveIndex(2)}
              />
            </Reveal>

            <Reveal delay={0.1}>
              <GalleryCard
                frame={GALLERY_FRAMES[5]}
                aspectClass="aspect-[16/10]"
                onOpen={() => setActiveIndex(5)}
              />
            </Reveal>
          </div>
        </div>
      </div>

      {/* Editorial Lightbox Modal */}
      <AnimatePresence>
        {activeFrame && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeFrame.title}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-[#182A21]/94 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#F4F0E7] text-[#25251F] p-4 sm:p-5 md:p-7 border border-[#D9CBB7]"
            >
              <div className="flex items-center justify-between gap-3 pb-3 sm:pb-4 border-b border-[#D9CBB7]">
                <p className="text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[#78836A] truncate">
                  {activeFrame.figure} · {activeFrame.title}
                </p>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous photograph"
                    className="w-10 h-10 inline-flex items-center justify-center border border-[#D9CBB7] hover:border-[#233C30] text-[#25251F] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="w-10 h-10 inline-flex items-center justify-center border border-[#D9CBB7] hover:border-[#233C30] text-[#25251F] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close gallery view"
                    className="w-10 h-10 inline-flex items-center justify-center bg-[#233C30] text-[#F4F0E7] hover:bg-[#182A21] transition-colors"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              <div className="mt-4 sm:mt-5 max-h-[65vh] sm:max-h-[70vh] overflow-hidden bg-[#EAE3D5] flex items-center justify-center">
                <img
                  src={activeFrame.src}
                  alt={activeFrame.alt}
                  referrerPolicy="no-referrer"
                  className={`max-h-[62vh] sm:max-h-[68vh] w-full object-contain ${
                    activeFrame.objectPosition ?? 'object-center'
                  }`}
                />
              </div>

              <div className="mt-3.5 sm:mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-xs sm:text-sm text-[#795B43]">
                <p>{activeFrame.caption}</p>
                <span className="font-serif italic text-base text-[#25251F] shrink-0 tabular-nums">
                  {activeIndex + 1} / {GALLERY_FRAMES.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

interface GalleryCardProps {
  frame: GalleryFrame;
  aspectClass: string;
  onOpen: () => void;
}

function GalleryCard({ frame, aspectClass, onOpen }: GalleryCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#233C30]"
    >
      <div
        className={`relative w-full overflow-hidden bg-[#D9CBB7]/40 ${aspectClass}`}
      >
        <img
          src={frame.src}
          alt={frame.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${
            frame.objectPosition ?? 'object-center'
          } transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
        />
        <span
          aria-hidden="true"
          className="hidden sm:inline-flex absolute bottom-4 right-4 w-9 h-9 bg-[#F4F0E7]/90 text-[#233C30] items-center justify-center opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
        >
          <Expand className="w-4 h-4" strokeWidth={1.5} />
        </span>
      </div>
      <div className="mt-3 pt-2.5 border-t border-[#D9CBB7] flex items-baseline justify-between gap-4">
        <p className="font-serif text-xl sm:text-2xl text-[#25251F] group-hover:text-[#233C30] transition-colors">
          {frame.title}
        </p>
        <span className="font-serif italic text-sm text-[#78836A] shrink-0">
          {frame.figure}
        </span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-[#795B43]">
        {frame.caption}
      </p>
    </button>
  );
}
