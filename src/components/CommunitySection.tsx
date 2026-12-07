import { ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, COMMUNITY_FORMATS, IMAGES } from '../data/bekuData';
import { EditorialImage } from './EditorialImage';
import { LineMask, Reveal } from './Reveal';

export function CommunitySection() {
  return (
    <section
      id="community"
      className="scroll-mt-16 md:scroll-mt-20 py-20 sm:py-24 md:py-32 lg:py-40 bg-[#F4F0E7] text-[#25251F] paper-grain"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14">
        {/* Folio Bar */}
        <Reveal>
          <div className="flex items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-[#D9CBB7] text-[10px] sm:text-[11px] md:text-xs tracking-[0.22em] uppercase text-[#78836A]">
            <span>Chapter V · Community &amp; Events</span>
            <span className="hidden sm:inline text-[#795B43]">
              Readings, Workshops &amp; Gatherings
            </span>
          </div>
        </Reveal>

        {/* Asymmetric Broadsheet Split */}
        <div className="mt-10 sm:mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Left Atmospheric Evening Frame */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <Reveal>
              <EditorialImage
                src={IMAGES.communityEvening}
                alt="Intimate evening book reading inside Bēku under warm pendant lamps and forest green bookshelves"
                imgClassName="aspect-[16/10]"
                figureLabel="Fig. 06"
                caption="Warm pendant light over evening book readings and neighborhood conversations."
                parallax
              />
            </Reveal>

            <Reveal delay={0.08}>
              <p className="font-serif italic text-2xl sm:text-[1.75rem] md:text-3xl text-[#233C30] leading-snug max-w-2xl">
                “Strangers arrive solo with a notebook, share a table under the
                pendant lamps, and leave with a new circle of friends.”
              </p>
            </Reveal>
          </div>

          {/* Right Program Ledger */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.85rem)] font-normal leading-[1.06] text-[#25251F]">
              <LineMask>Evenings built</LineMask>
              <LineMask delay={0.08}>
                around <em className="italic text-[#233C30]">shared stories.</em>
              </LineMask>
            </h2>

            <div className="mt-8 sm:mt-10 border-t border-[#D9CBB7]">
              {COMMUNITY_FORMATS.map((format, idx) => (
                <Reveal key={format.number} delay={idx * 0.06}>
                  <article className="py-5 sm:py-6 border-b border-[#D9CBB7]">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-serif italic text-base text-[#795B43] tabular-nums">
                        {format.number}.
                      </span>
                      <span className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#78836A]">
                        {format.cadence}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-[1.45rem] sm:text-[1.55rem] font-normal text-[#25251F] leading-snug">
                      {format.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.75] text-[#25251F]/80">
                      {format.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.14}>
              <div className="mt-8">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center sm:justify-start gap-3 w-full sm:w-auto px-6 py-3.5 bg-[#233C30] text-[#F4F0E7] text-xs md:text-[13px] font-medium tracking-[0.1em] uppercase hover:bg-[#182A21] transition-colors duration-200 whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233C30]"
                >
                  <span>Follow {BUSINESS_INFO.instagramHandle} for Schedule</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
