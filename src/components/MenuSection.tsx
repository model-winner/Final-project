import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryKey,
  IMAGES,
} from '../data/bekuData';
import { EditorialImage } from './EditorialImage';
import { LineMask, Reveal } from './Reveal';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategoryKey>(
    'all'
  );
  const shouldReduceMotion = useReducedMotion();

  const filteredItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="scroll-mt-16 md:scroll-mt-20 py-20 sm:py-24 md:py-32 lg:py-40 bg-[#F4F0E7] text-[#25251F] paper-grain"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14">
        {/* Folio Bar */}
        <Reveal>
          <div className="flex items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-[#D9CBB7] text-[10px] sm:text-[11px] md:text-xs tracking-[0.22em] uppercase text-[#78836A]">
            <span>Chapter III · Bakery &amp; Menu</span>
            <span className="hidden sm:inline text-[#795B43]">
              Small-Batch Bakes &amp; Espresso Bar
            </span>
          </div>
        </Reveal>

        {/* Broadsheet Title Split */}
        <div className="mt-10 sm:mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-[clamp(2.3rem,5.2vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#25251F]">
              <LineMask>From the oven</LineMask>
              <LineMask delay={0.08}>
                <em className="italic text-[#233C30]">&amp; the espresso bar.</em>
              </LineMask>
            </h2>
          </div>

          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="text-sm md:text-[15px] leading-[1.75] text-[#795B43]">
              Celebrating eggless French viennoiserie, Karnataka-inspired
              pastries, botanical lattes, and warm kitchen plates—crafted in
              small batches each day.
            </p>
          </Reveal>
        </div>

        {/* Two-Column Broadsheet Menu */}
        <div className="mt-10 sm:mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Left Sticky Culinary Showcase */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <Reveal>
              <EditorialImage
                src={IMAGES.bakeryTable}
                alt="Golden butter croissants, iced ceremonial matcha latte, and rose latte on a wooden table at Bēku"
                imgClassName="aspect-[16/10] sm:aspect-[4/3]"
                figureLabel="Fig. 04"
                caption="Laminated eggless croissants paired with iced matcha and our White Chocolate & Rose Latte."
                parallax
              />
            </Reveal>

            <Reveal delay={0.08} className="hidden lg:block">
              <div className="p-7 bg-[#EAE3D5]/75 border border-[#D9CBB7]">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#78836A] mb-2">
                  Counter Note
                </p>
                <p className="font-serif italic text-2xl text-[#233C30] leading-snug">
                  “Fresh trays rotate throughout the afternoon.”
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#25251F]/80">
                  Our bakery counter evolves with seasonal ingredients and small
                  oven runs. Ask our baristas for today’s warm bakes and pour-over
                  beans when you arrive.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Typographic Menu Ledger */}
          <div className="lg:col-span-7">
            {/* Horizontal Scroll-Safe Editorial Underline Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter menu offerings"
              className="flex items-center gap-x-6 sm:gap-x-7 overflow-x-auto no-scrollbar border-b border-[#D9CBB7]"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.key;
                return (
                  <button
                    key={category.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.key)}
                    className={`relative pb-3.5 pt-2 text-[11px] sm:text-xs md:text-[13px] tracking-[0.11em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#233C30] ${
                      isActive
                        ? 'text-[#233C30] font-semibold'
                        : 'text-[#795B43] hover:text-[#25251F]'
                    }`}
                  >
                    <span>{category.label}</span>
                    {isActive && !shouldReduceMotion && (
                      <motion.span
                        layoutId="menu-tab-underline"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#233C30]"
                      />
                    )}
                    {isActive && shouldReduceMotion && (
                      <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#233C30]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Menu Rows */}
            <AnimatePresence mode="wait">
              <motion.ul
                key={activeCategory}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="divide-y divide-[#D9CBB7]"
              >
                {filteredItems.map((item, index) => (
                  <li
                    key={item.id}
                    className="editorial-rule-hover py-6 sm:py-7 md:py-8 transition-transform duration-300 md:hover:translate-x-1.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-2">
                      <div className="flex items-baseline gap-3 sm:gap-4">
                        <span className="font-serif italic text-sm text-[#78836A] tabular-nums shrink-0">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-serif text-[1.5rem] sm:text-[1.65rem] md:text-[1.95rem] font-normal leading-tight text-[#25251F]">
                          {item.name}
                        </h3>
                      </div>

                      <span className="pl-7 sm:pl-4 text-[10px] sm:text-[11px] tracking-[0.15em] uppercase text-[#78836A] shrink-0">
                        {item.categoryLabel}
                        {item.note ? ` · ${item.note}` : ''}
                      </span>
                    </div>

                    <p className="mt-2 pl-7 sm:pl-8 max-w-2xl text-sm md:text-[15px] leading-[1.72] text-[#25251F]/78">
                      {item.description}
                    </p>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>

            {/* Mobile Counter Note placed naturally below menu rows */}
            <div className="mt-8 p-6 bg-[#EAE3D5]/75 border border-[#D9CBB7] lg:hidden">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#78836A] mb-1.5">
                Counter Note
              </p>
              <p className="font-serif italic text-xl text-[#233C30] leading-snug">
                “Fresh trays rotate throughout the afternoon.”
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#25251F]/80">
                Ask our baristas at the counter for today’s fresh oven bakes and
                seasonal pour-over roasts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
