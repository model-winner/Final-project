import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Shuffle, ArrowDown } from 'lucide-react';
import { AFTERNOON_MOODS } from '../data/bekuData';
import { DriftIntensity } from './FallingCoffeeBeans';
import { LineMask, Reveal } from './Reveal';

interface AfternoonCuratorProps {
  driftIntensity: DriftIntensity;
  onChangeDrift: (mode: DriftIntensity) => void;
}

export function AfternoonCurator({
  driftIntensity,
  onChangeDrift,
}: AfternoonCuratorProps) {
  const [selectedId, setSelectedId] = useState(AFTERNOON_MOODS[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeMood =
    AFTERNOON_MOODS.find((mood) => mood.id === selectedId) ??
    AFTERNOON_MOODS[0];

  const handleShuffle = () => {
    const currentIndex = AFTERNOON_MOODS.findIndex(
      (mood) => mood.id === activeMood.id
    );
    const nextIndex = (currentIndex + 1) % AFTERNOON_MOODS.length;
    setSelectedId(AFTERNOON_MOODS[nextIndex].id);
  };

  return (
    <section
      aria-label="Interactive afternoon pairing"
      className="py-16 sm:py-20 md:py-24 bg-[#EAE3D5]/65 border-y border-[#D9CBB7] text-[#25251F]"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Controls: Mood Selection + Coffee Bean Breeze Control */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#78836A] mb-3">
                Curate Your Visit
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-normal leading-[1.08] text-[#25251F]">
                <LineMask>How would you like</LineMask>
                <LineMask delay={0.07}>
                  <em className="italic text-[#233C30]">to spend the hour?</em>
                </LineMask>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#795B43] max-w-md">
                Choose a mood to pair a drink from the espresso bar, a bake
                from the oven, a quiet seat, and a shelf to browse.
              </p>
            </Reveal>

            {/* Interactive Mood Tabs */}
            <div
              role="tablist"
              aria-label="Choose your afternoon mood"
              className="grid grid-cols-2 gap-2.5"
            >
              {AFTERNOON_MOODS.map((mood) => {
                const isSelected = mood.id === activeMood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(mood.id)}
                    className={`px-4 py-3.5 text-left border transition-all duration-200 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233C30] ${
                      isSelected
                        ? 'bg-[#233C30] border-[#233C30] text-[#F4F0E7]'
                        : 'bg-[#F4F0E7]/80 border-[#D9CBB7] text-[#25251F] hover:border-[#233C30]'
                    }`}
                  >
                    <span className="font-serif text-lg sm:text-xl block leading-snug">
                      {mood.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Falling Coffee Beans Breeze Control */}
            <div className="pt-4 border-t border-[#D9CBB7] flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] tracking-[0.18em] uppercase text-[#78836A]">
                Roasted Bean Drift
              </span>

              <div
                role="group"
                aria-label="Coffee bean falling animation intensity"
                className="inline-flex border border-[#D9CBB7] bg-[#F4F0E7]/70"
              >
                {(
                  [
                    { key: 'gentle', label: 'Gentle' },
                    { key: 'breezy', label: 'Breezy' },
                    { key: 'paused', label: 'Still' },
                  ] as const
                ).map((mode) => {
                  const active = driftIntensity === mode.key;
                  return (
                    <button
                      key={mode.key}
                      type="button"
                      onClick={() => onChangeDrift(mode.key)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-[11px] tracking-[0.12em] uppercase transition-colors min-h-[36px] ${
                        active
                          ? 'bg-[#233C30] text-[#F4F0E7]'
                          : 'text-[#795B43] hover:text-[#25251F]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Curated Pairing Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMood.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#F4F0E7] border border-[#D9CBB7] p-6 sm:p-9 md:p-11"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#D9CBB7]">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#78836A]">
                      Recommended Pairing
                    </p>
                    <h3 className="mt-1 font-serif text-3xl md:text-4xl text-[#233C30]">
                      {activeMood.label}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleShuffle}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-[#D9CBB7] text-xs tracking-[0.12em] uppercase text-[#25251F] hover:border-[#233C30] hover:text-[#233C30] transition-colors min-h-[40px]"
                  >
                    <Shuffle className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Next Mood</span>
                  </button>
                </div>

                <p className="mt-5 font-serif italic text-xl md:text-2xl text-[#795B43]">
                  “{activeMood.tagline}”
                </p>

                <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#D9CBB7] pt-7">
                  <div>
                    <dt className="text-[11px] tracking-[0.18em] uppercase text-[#78836A] mb-1.5">
                      In Your Cup
                    </dt>
                    <dd className="font-serif text-2xl text-[#25251F]">
                      {activeMood.cup}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] tracking-[0.18em] uppercase text-[#78836A] mb-1.5">
                      From the Oven &amp; Kitchen
                    </dt>
                    <dd className="font-serif text-2xl text-[#25251F]">
                      {activeMood.bite}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] tracking-[0.18em] uppercase text-[#78836A] mb-1.5">
                      Where to Sit
                    </dt>
                    <dd className="text-sm leading-relaxed text-[#25251F]/85">
                      {activeMood.seat}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] tracking-[0.18em] uppercase text-[#78836A] mb-1.5">
                      From the Shelves
                    </dt>
                    <dd className="text-sm leading-relaxed text-[#25251F]/85">
                      {activeMood.shelf}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 pt-5 border-t border-[#D9CBB7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#795B43]">{activeMood.note}</p>
                  <a
                    href="#menu"
                    className="editorial-link text-xs tracking-[0.14em] uppercase text-[#233C30] font-medium whitespace-nowrap shrink-0"
                  >
                    <span>Explore Full Menu</span>
                    <ArrowDown className="w-3.5 h-3.5 ml-1.5" strokeWidth={1.5} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
