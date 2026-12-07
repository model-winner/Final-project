import { EditorialImage } from './EditorialImage';
import { LineMask, Reveal } from './Reveal';
import { IMAGES } from '../data/bekuData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 md:scroll-mt-20 py-20 sm:py-24 md:py-32 lg:py-40 bg-[#F4F0E7] text-[#25251F] paper-grain"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14">
        {/* Folio Chapter Bar */}
        <Reveal>
          <div className="flex items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-[#D9CBB7] text-[10px] sm:text-[11px] md:text-xs tracking-[0.22em] uppercase text-[#78836A]">
            <span>Chapter I · The House on 9th Cross</span>
            <span className="hidden sm:inline text-[#795B43]">
              JP Nagar · Bengaluru
            </span>
          </div>
        </Reveal>

        {/* Monumental Editorial Thesis Statement */}
        <div className="mt-10 sm:mt-14 md:mt-20 max-w-5xl">
          <h2 className="font-serif text-[clamp(2.1rem,5.2vw,4.5rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#25251F]">
            <LineMask>
              In Kannada, <em className="italic text-[#233C30]">bēku</em> means
              “I want” —
            </LineMask>
            <LineMask delay={0.08}>
              a quiet longing for unhurried mornings,
            </LineMask>
            <LineMask delay={0.16}>
              warm pastry, and a room full of books.
            </LineMask>
          </h2>
        </div>

        {/* Asymmetric 12-Column Editorial Composition */}
        <div className="mt-12 sm:mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Left Column: Tall Garden Portrait + Narrative Prose */}
          <div className="lg:col-span-5 space-y-10 sm:space-y-12">
            <Reveal>
              <EditorialImage
                src={IMAGES.gardenSeating}
                alt="Guest reading in Bēku's leafy tropical courtyard garden"
                imgClassName="aspect-[4/5] sm:aspect-[3/4]"
                objectPosition="object-[50%_82%]"
                figureLabel="Fig. 01"
                caption="Afternoon light filtering through frangipani trees onto the courtyard tables."
                parallax
              />
            </Reveal>

            <Reveal delay={0.08}>
              <div className="max-w-prose space-y-5 sm:space-y-6 text-[15px] md:text-[16px] leading-[1.82] text-[#25251F]/88">
                <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[3.5rem] sm:first-letter:text-[4rem] first-letter:leading-[0.8] first-letter:text-[#233C30]">
                  Set inside a converted heritage bungalow in JP Nagar 3rd Phase,
                  Bēku was founded as an inclusive, queer-run neighborhood haven
                  where no one rushes you from your seat. Whether you arrive
                  solo with a novel or gather around a teak table with friends,
                  the house unfolds at your own pace.
                </p>
                <p>
                  Sunlight moves gently across terracotta planters, timber
                  louvres, and floor-to-ceiling shelves—inviting you to stay from
                  the first espresso of midday until the reading lamps flicker on
                  at dusk.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Wide Veranda Frame + Pull Quote + Architectural Notes */}
          <div className="lg:col-span-7 lg:pl-8 space-y-10 sm:space-y-14">
            <Reveal delay={0.08}>
              <EditorialImage
                src={IMAGES.cafeVeranda}
                alt="Sunlit teak veranda table with ceramic latte and open notebook at Bēku"
                imgClassName="aspect-[4/3] sm:aspect-[16/11]"
                figureLabel="Fig. 02"
                caption="Teak veranda desks looking out onto monsoon palms and ferns."
                parallax
              />
            </Reveal>

            <Reveal delay={0.12}>
              <blockquote className="py-8 sm:py-10 border-y border-[#D9CBB7]">
                <p className="font-serif italic text-2xl sm:text-3xl md:text-[2.35rem] leading-[1.3] text-[#233C30] max-w-2xl">
                  “More than a stop for coffee—a lived-in living room where
                  baking, reading, and community sit at the same table.”
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-1">
                <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-0 border-b sm:border-b-0 border-[#D9CBB7]/70">
                  <dt className="text-[11px] tracking-[0.2em] uppercase text-[#78836A]">
                    The House
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#25251F]/85">
                    Indoor reading rooms and shaded garden courtyard seating.
                  </dd>
                </div>
                <div className="space-y-1.5 sm:space-y-2 pb-4 sm:pb-0 border-b sm:border-b-0 border-[#D9CBB7]/70">
                  <dt className="text-[11px] tracking-[0.2em] uppercase text-[#78836A]">
                    The Kitchen
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#25251F]/85">
                    Specialty coffee, eggless laminated pastries, and warm mains.
                  </dd>
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  <dt className="text-[11px] tracking-[0.2em] uppercase text-[#78836A]">
                    The Hours
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#25251F]/85 tabular-nums">
                    Open daily, 11:00 AM until 11:00 PM on 9th Cross Road.
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
