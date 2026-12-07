import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/bekuData';
import { DriftIntensity } from './FallingCoffeeBeans';

interface HeroSectionProps {
  driftIntensity: DriftIntensity;
  onToggleDrift: () => void;
}

export function HeroSection({
  driftIntensity,
  onToggleDrift,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.13]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between bg-[#182A21] text-[#F4F0E7]"
    >
      {/* Full-Bleed Cinematic Bungalow Photograph */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        initial={shouldReduceMotion ? false : { scale: 1.13 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 -top-4 -bottom-16 will-change-transform"
      >
        <img
          src={IMAGES.heroBungalow}
          alt="Heritage Bengaluru bungalow veranda shaded by sprawling rain trees and flowering bougainvillea at Bēku"
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric Multi-Stop Film Scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#182A21]/95 via-[#182A21]/42 to-[#182A21]/48"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#182A21]/78 via-[#182A21]/22 to-transparent"
      />

      {/* Top Editorial Folio Coordinates */}
      <div className="relative z-10 w-full max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 pt-20 sm:pt-24 md:pt-28">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 pb-3.5 sm:pb-4 border-b border-[#F4F0E7]/20 text-[10px] sm:text-[11px] md:text-xs tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#D9CBB7]"
        >
          <span>JP Nagar 3rd Phase · Bengaluru</span>
          <span className="hidden sm:inline">Café · Bakery · Bookstore</span>
          <span className="tabular-nums">12°54′N · 77°35′E</span>
        </motion.div>
      </div>

      {/* Main Cinematic Title & Bottom Anchor */}
      <motion.div
        style={shouldReduceMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 w-full max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 pb-10 sm:pb-12 md:pb-16 pt-10 sm:pt-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Monumental Typographic Statement */}
          <div className="lg:col-span-9">
            <h1 className="font-serif text-[clamp(2.65rem,8vw,6.75rem)] font-normal leading-[0.95] tracking-[-0.02em] text-[#F4F0E7]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 1.0,
                    delay: 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  A little space
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1.5 sm:pb-2">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 1.0,
                    delay: 0.26,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  to <em className="italic font-normal text-[#EAE3D5]">slow down.</em>
                </motion.span>
              </span>
            </h1>

            {/* Bottom Action & Narrative Hairline Band */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.44,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-7 sm:mt-10 pt-6 sm:pt-8 border-t border-[#F4F0E7]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <p className="max-w-md text-sm md:text-[15px] leading-[1.7] text-[#F4F0E7]/85 font-light">
                Tucked beneath rain trees on 9th Cross Road—specialty coffee,
                small-batch eggless bakes, independent books, and quiet evening
                gatherings.
              </p>

              <a
                href="#about"
                className="group inline-flex items-center gap-3.5 text-xs md:text-[13px] tracking-[0.16em] uppercase text-[#F4F0E7] shrink-0 self-start sm:self-auto min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F0E7]"
              >
                <span className="editorial-link py-1">Explore the Sanctuary</span>
                <span className="w-11 h-11 rounded-full border border-[#F4F0E7]/45 inline-flex items-center justify-center transition-all duration-300 group-hover:bg-[#F4F0E7] group-hover:text-[#233C30] group-hover:border-[#F4F0E7]">
                  <ArrowDownRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </span>
              </a>
            </motion.div>
          </div>

          {/* Right Editorial Info & Bean Drift Toggle (Desktop) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.0,
              delay: 0.56,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="hidden lg:flex lg:col-span-3 flex-col items-end text-right space-y-5 pb-1"
          >
            <div className="space-y-1">
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#D9CBB7]">
                Hours
              </p>
              <p className="font-serif text-xl text-[#F4F0E7] tabular-nums">
                11:00 AM – 11:00 PM
              </p>
              <p className="text-xs text-[#D9CBB7]/80">Monday through Sunday</p>
            </div>

            {!shouldReduceMotion && (
              <button
                type="button"
                onClick={onToggleDrift}
                className="px-4 py-2 border border-[#F4F0E7]/35 text-[11px] tracking-[0.16em] uppercase text-[#EAE3D5] hover:bg-[#F4F0E7] hover:text-[#233C30] transition-colors duration-200"
              >
                Coffee Drift ·{' '}
                {driftIntensity === 'paused' ? 'Paused' : 'Falling'}
              </button>
            )}
          </motion.div>
        </div>

        {/* Mobile Hours & Drift Strip */}
        <div className="mt-5 pt-4 border-t border-[#F4F0E7]/15 flex lg:hidden items-center justify-between gap-4 text-[10px] sm:text-[11px] tracking-[0.15em] uppercase text-[#D9CBB7]">
          <span>{BUSINESS_INFO.hoursSummary}</span>
          {!shouldReduceMotion && (
            <button
              type="button"
              onClick={onToggleDrift}
              className="underline underline-offset-4 text-[#F4F0E7]"
            >
              {driftIntensity === 'paused' ? 'Resume Beans' : 'Pause Beans'}
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
}
