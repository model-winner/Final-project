import { IMAGES } from '../data/bekuData';
import { EditorialImage } from './EditorialImage';
import { LineMask, Reveal } from './Reveal';

const CAFE_PILLARS = [
  {
    index: 'I',
    title: 'Indoor & Garden Sanctuary',
    detail:
      'Choose a breeze-cooled veranda table shaded by tropical foliage or a quiet timber desk inside by the shelves.',
  },
  {
    index: 'II',
    title: 'Unhurried Coffee Rituals',
    detail:
      'Ceremonial matcha whisked to order, rose-kissed espresso lattes, and chilled hazelnut brews served in handmade stoneware.',
  },
  {
    index: 'III',
    title: 'Made for Lingering',
    detail:
      'Bring a journal, share warm pastries with friends, or spend an entire afternoon reading without anyone rushing your table.',
  },
] as const;

export function CafeSection() {
  return (
    <section
      id="cafe"
      className="scroll-mt-16 md:scroll-mt-20 py-20 sm:py-24 md:py-32 lg:py-40 bg-[#233C30] text-[#F4F0E7] overflow-hidden"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14">
        {/* Folio Bar */}
        <Reveal>
          <div className="flex items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-[#F4F0E7]/20 text-[10px] sm:text-[11px] md:text-xs tracking-[0.22em] uppercase text-[#D9CBB7]">
            <span>Chapter II · The Café Experience</span>
            <span className="hidden sm:inline">Morning Brews &amp; Dusk Light</span>
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Unique Pour-Over Bar Photograph */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <Reveal>
              <EditorialImage
                src={IMAGES.pouroverBar}
                alt="Barista pouring hot water from a gooseneck kettle into a glass coffee dripper at Bēku espresso bar"
                frameClassName="bg-[#182A21]"
                imgClassName="aspect-[4/3]"
                caption="Slow-poured single-origin roasts, stoneware cups, and morning light along the espresso counter."
                parallax
                darkCaption
              />
            </Reveal>
          </div>

          {/* Editorial Narrative & Pillars */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <h2 className="font-serif text-[clamp(2.2rem,4.3vw,3.75rem)] font-normal leading-[1.07] text-[#F4F0E7]">
              <LineMask>Warm wood,</LineMask>
              <LineMask delay={0.08}>
                monsoon greens, <em className="italic text-[#EAE3D5]">&amp; coffee</em>
              </LineMask>
              <LineMask delay={0.16}>brewed to pause by.</LineMask>
            </h2>

            <Reveal delay={0.1}>
              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.82] text-[#F4F0E7]/85 font-light">
                Bengaluru moves fast outside the gate. Step onto the stone
                path at Bēku and the pace softens—stoneware cups warm your
                hands, leaves brush past the arched windows, and every table
                holds space for conversation or quiet focus.
              </p>
            </Reveal>

            <div className="mt-10 border-t border-[#F4F0E7]/20">
              {CAFE_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.index} delay={idx * 0.06}>
                  <div className="py-5 sm:py-6 border-b border-[#F4F0E7]/20 flex gap-5 sm:gap-6 transition-transform duration-300 md:hover:translate-x-1.5">
                    <span className="font-serif italic text-xl text-[#D9CBB7] shrink-0 w-6">
                      {pillar.index}.
                    </span>
                    <div>
                      <h3 className="font-serif text-[1.35rem] sm:text-[1.45rem] text-[#F4F0E7] font-normal tracking-wide">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 sm:mt-2 text-sm leading-relaxed text-[#F4F0E7]/78 font-light">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
