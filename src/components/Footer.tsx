import { BUSINESS_INFO } from '../data/bekuData';

const FOOTER_LINKS = [
  { label: 'Story', href: '#about' },
  { label: 'The Café', href: '#cafe' },
  { label: 'Bakery & Menu', href: '#menu' },
  { label: 'Bookstore', href: '#bookstore' },
  { label: 'Community', href: '#community' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#visit' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#182A21] text-[#F4F0E7] pt-16 sm:pt-20 pb-12 sm:pb-14 border-t border-[#F4F0E7]/10">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12 pb-12 sm:pb-16 border-b border-[#F4F0E7]/15">
          <div className="md:col-span-5 space-y-3 sm:space-y-4">
            <a
              href="#hero"
              className="inline-block font-serif text-4xl md:text-5xl tracking-[0.03em] text-[#F4F0E7]"
            >
              Bēku
            </a>
            <p className="font-serif italic text-xl text-[#D9CBB7]">
              A little space to slow down.
            </p>
            <p className="pt-2 text-xs text-[#D9CBB7]/80 leading-relaxed max-w-sm">
              {BUSINESS_INFO.fullAddress}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#D9CBB7]/70 mb-4 sm:mb-5">
              Index
            </p>
            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-y-2 sm:gap-y-3 gap-x-6 text-sm"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="editorial-link w-fit min-h-[36px] text-[#F4F0E7]/85 hover:text-[#F4F0E7]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3 space-y-2.5 sm:space-y-3.5">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#D9CBB7]/70 mb-4 sm:mb-5">
              Direct
            </p>
            <p className="text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="editorial-link min-h-[36px] text-[#F4F0E7]/90 hover:text-[#F4F0E7] tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
            <p className="text-sm">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link min-h-[36px] text-[#F4F0E7]/90 hover:text-[#F4F0E7]"
              >
                Instagram · {BUSINESS_INFO.instagramHandle}
              </a>
            </p>
            <p className="text-sm">
              <a
                href={BUSINESS_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link min-h-[36px] text-[#F4F0E7]/90 hover:text-[#F4F0E7]"
              >
                {BUSINESS_INFO.websiteLabel}
              </a>
            </p>
            <p className="text-sm">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link min-h-[36px] text-[#F4F0E7]/90 hover:text-[#F4F0E7]"
              >
                Google Maps Directions
              </a>
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-xs tracking-wide text-[#D9CBB7]/70">
          <p>
            © {year} {BUSINESS_INFO.fullTitle}. Bengaluru, India.
          </p>
          <p>{BUSINESS_INFO.hoursSummary}</p>
        </div>
      </div>
    </footer>
  );
}
