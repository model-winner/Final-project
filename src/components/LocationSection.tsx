import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  MapPin,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/bekuData';
import { LineMask, Reveal } from './Reveal';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="visit"
      className="scroll-mt-16 md:scroll-mt-20 py-20 sm:py-24 md:py-32 lg:py-40 bg-[#F4F0E7] text-[#25251F] paper-grain"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14">
        {/* Folio Bar */}
        <Reveal>
          <div className="flex items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-[#D9CBB7] text-[10px] sm:text-[11px] md:text-xs tracking-[0.22em] uppercase text-[#78836A]">
            <span>Chapter VII · Visit Bēku</span>
            <span className="hidden sm:inline text-[#795B43]">
              9th Cross Road · JP Nagar
            </span>
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Address & Hours Column */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-10">
            <h2 className="font-serif text-[clamp(2.3rem,5vw,4.35rem)] font-normal leading-[1.06] text-[#25251F]">
              <LineMask>Find us beneath</LineMask>
              <LineMask delay={0.08}>
                <em className="italic text-[#233C30]">the rain trees.</em>
              </LineMask>
            </h2>

            <Reveal delay={0.08}>
              <div className="pt-2 sm:pt-4 space-y-2.5 sm:space-y-3">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#78836A]">
                  Address
                </p>
                <address className="not-italic font-serif text-2xl sm:text-3xl md:text-[2.15rem] leading-[1.3] text-[#25251F]">
                  {BUSINESS_INFO.addressLine1}
                  <br />
                  {BUSINESS_INFO.addressLine2}
                </address>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#233C30] text-[#F4F0E7] text-xs md:text-[13px] font-medium tracking-[0.1em] uppercase hover:bg-[#182A21] transition-colors duration-200 whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233C30]"
                >
                  <MapPin className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>Open in Google Maps</span>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#D9CBB7] text-[#25251F] text-xs md:text-[13px] font-medium tracking-[0.08em] uppercase hover:border-[#233C30] hover:text-[#233C30] transition-colors duration-200 whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233C30]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="w-4 h-4 text-[#233C30] shrink-0"
                        strokeWidth={1.75}
                      />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="pt-7 sm:pt-8 border-t border-[#D9CBB7] max-w-xl">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#78836A] mb-2">
                  Opening Hours
                </p>
                <p className="font-serif text-2xl md:text-3xl text-[#25251F]">
                  {BUSINESS_INFO.hoursSummary}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#795B43]">
                  {BUSINESS_INFO.hoursNote}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Direct Contact Ledger Column */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="bg-[#EAE3D5]/80 border border-[#D9CBB7] p-6 sm:p-8 md:p-11">
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#78836A] pb-5 sm:pb-6 border-b border-[#D9CBB7]">
                  Connect &amp; Inquiries
                </p>

                <dl className="divide-y divide-[#D9CBB7]">
                  <div className="py-5 sm:py-7">
                    <dt className="text-[11px] tracking-[0.18em] uppercase text-[#795B43] mb-2">
                      Telephone
                    </dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="editorial-link font-serif text-xl sm:text-2xl md:text-[1.75rem] text-[#25251F] hover:text-[#233C30] tabular-nums min-h-[44px]"
                      >
                        <Phone
                          className="w-4 h-4 mr-3 text-[#78836A] shrink-0"
                          strokeWidth={1.5}
                        />
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>

                  <div className="py-5 sm:py-7">
                    <dt className="text-[11px] tracking-[0.18em] uppercase text-[#795B43] mb-2">
                      Instagram &amp; Weekly Events
                    </dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link font-serif text-xl sm:text-2xl md:text-[1.75rem] text-[#25251F] hover:text-[#233C30] min-h-[44px]"
                      >
                        <Instagram
                          className="w-4 h-4 mr-3 text-[#78836A] shrink-0"
                          strokeWidth={1.5}
                        />
                        {BUSINESS_INFO.instagramHandle}
                      </a>
                    </dd>
                  </div>

                  <div className="py-5 sm:py-7">
                    <dt className="text-[11px] tracking-[0.18em] uppercase text-[#795B43] mb-2">
                      Official Website
                    </dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link font-serif text-xl sm:text-2xl md:text-[1.75rem] text-[#25251F] hover:text-[#233C30] min-h-[44px]"
                      >
                        <span>{BUSINESS_INFO.websiteLabel}</span>
                        <ArrowUpRight
                          className="w-4 h-4 ml-2.5 text-[#78836A] shrink-0"
                          strokeWidth={1.5}
                        />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
