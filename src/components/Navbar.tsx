import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bekuData';

const NAV_LINKS = [
  { label: 'Story', href: '#about' },
  { label: 'The Café', href: '#cafe' },
  { label: 'Menu', href: '#menu' },
  { label: 'Bookstore', href: '#bookstore' },
  { label: 'Community', href: '#community' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Lock background page scroll while mobile navigation drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled || mobileOpen
            ? 'bg-[#F4F0E7]/95 backdrop-blur-md border-b border-[#D9CBB7]/80 text-[#25251F]'
            : 'bg-gradient-to-b from-[#182A21]/78 via-[#182A21]/28 to-transparent text-[#F4F0E7]'
        }`}
      >
        <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 h-16 md:h-20 flex items-center justify-between gap-6 md:gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#hero"
            onClick={handleLinkClick}
            className="font-serif text-[1.75rem] md:text-[2rem] font-normal tracking-[0.04em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
          >
            Bēku
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-11 text-[12px] font-medium tracking-[0.14em] uppercase"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="editorial-link py-1 whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#visit"
              className={`hidden md:inline-flex items-center justify-center px-6 py-2.5 text-[12px] font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                scrolled
                  ? 'bg-[#233C30] text-[#F4F0E7] hover:bg-[#182A21] focus-visible:outline-[#233C30]'
                  : 'border border-[#F4F0E7]/60 text-[#F4F0E7] hover:bg-[#F4F0E7] hover:text-[#233C30] focus-visible:outline-[#F4F0E7]'
              }`}
            >
              Visit Us
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 focus-visible:outline-2 focus-visible:outline-current"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Reading Progress Hairline */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className={`h-[1.5px] origin-left transition-colors duration-300 ${
              scrolled ? 'bg-[#233C30]' : 'bg-[#D9CBB7]/80'
            }`}
          />
        )}
      </header>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-[#F4F0E7] text-[#25251F] pt-24 pb-10 px-6 flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <nav className="flex flex-col border-t border-[#D9CBB7]">
              {[
                ...NAV_LINKS,
                { label: 'Visual Journal', href: '#gallery' },
                { label: 'Visit Us', href: '#visit' },
              ].map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, x: -10 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.04 * idx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`py-4 border-b border-[#D9CBB7] font-serif text-3xl transition-colors min-h-[48px] flex items-baseline justify-between ${
                    item.href === '#visit'
                      ? 'text-[#233C30] italic'
                      : 'text-[#25251F] hover:text-[#233C30]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans not-italic tracking-[0.18em] text-[#78836A] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="pt-8 space-y-1.5 text-sm text-[#795B43]">
              <p className="font-serif text-xl text-[#25251F]">
                {BUSINESS_INFO.fullTitle}
              </p>
              <p>{BUSINESS_INFO.addressLine1}</p>
              <p>{BUSINESS_INFO.addressLine2}</p>
              <p className="pt-2 text-xs tracking-[0.14em] uppercase text-[#233C30] font-medium">
                {BUSINESS_INFO.hoursSummary}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
