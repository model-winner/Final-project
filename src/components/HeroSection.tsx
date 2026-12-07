import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/bekuData';

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.14]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between bg-[#182A21] text-[#F4F0E7]"
    >
      {/* Full-Bleed Cinematic Photograph with Entry Settle & Scroll Parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        initial={shouldReduceMotion ? false : { scale: 1.14 }}
        animate={{ scale: 1.06 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 -top-4 -bottom-16 will-change-transform"
      >
        <img
          src={IMAGES.heroCourtyard}
          alt="Sunlit stone veranda and lush tropical garden at Bēku Café in JP Nagar, Bengaluru"
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_82%]"
        />
      </motion.div>

      {/* Atmospheric Multi-Stop Film Scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#182A21]/95 via-[#182A21]/45 to-[#182A21]/48"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#182A21]/78 via-[#182A21]/20 to-transparent"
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

      {/* Main Cinematic Title & Bottom Layered Vignette */}
      <motion.div
        style={shouldReduceMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 w-full max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 pb-10 sm:pb-12 md:pb-16 pt-10 sm:pt-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Monumental Typographic Statement */}
          <div className="lg:col-span-8">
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

          {/* Layered Editorial Inset Vignette (Desktop) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.05,
              delay: 0.56,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="hidden lg:flex lg:col-span-4 justify-end"
          >
            <div className="w-56 xl:w-64 p-2.5 bg-[#F4F0E7]/10 backdrop-blur-md border border-[#F4F0E7]/25">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#233C30]">
                <img
                  src={IMAGES.cafeVeranda}
                  alt="Morning latte and open notebook inside Bēku veranda"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#D9CBB7]">
                <span>Open Daily</span>
                <span className="tabular-nums">11:00 – 23:00</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile Hours Strip */}
        <div className="mt-5 pt-4 border-t border-[#F4F0E7]/15 flex lg:hidden items-center justify-between gap-4 text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#D9CBB7]">
          <span>{BUSINESS_INFO.hoursSummary}</span>
          <span className="hidden xs:inline">9th Cross Road</span>
        </div>
      </motion.div>
    </section>
  );
}
