# Design Specification — Bēku Café, Bakery & Bookstore

## 1. Analysis of Reference Direction (Tandjung Sari)

Studying the design language of **Tandjung Sari** reveals an approach rooted in unhurried hospitality rather than transactional templates:

- **Section Rhythm & Narrative Pacing**: Sections alternate cleanly between expansive atmospheric photography and calm, breathable editorial columns—avoiding dense card grids or commercial clutter.
- **Navigation Behavior**: A whisper-quiet transparent bar over full-bleed photography that transitions smoothly into a solid heritage surface as the reader scrolls into the story.
- **Typography & Pacing**: High-contrast editorial serif display headings paired with disciplined letter-spaced sans-serif micro-labels and comfortable long-form reading measures (`65–75ch`).
- **Colour & Surface Temperature**: Warm natural neutrals (ivory, sand, limestone) punctuated sparingly by deep botanical greens and warm timber browns, separated by delicate `1px` hairline rules instead of heavy drop shadows.
- **Motion Language**: Slow, settling cubic-bezier transitions (`cubic-bezier(0.16, 1, 0.3, 1)`), subtle vertical scroll parallax on anchor photographs, and gentle image scaling on hover.

---

## 2. Adaptation for Bēku (JP Nagar, Bengaluru)

Bēku translates this low-key tropical heritage aesthetic to South Bengaluru's tree-lined 9th Cross Road—combining a converted bungalow café, an eggless-forward artisanal bakery, an independent bookstore, and an intimate community gathering space.

### Colour System
- **Warm Ivory (`#F4F0E7`)**: Primary paper canvas across story, menu, community, and contact sections.
- **Soft Beige (`#D9CBB7` / `#EAE3D5`)**: Hairline structural dividers and bookstore/gallery surface contrast.
- **Deep Forest Green (`#233C30`)**: Atmospheric sanctuary chapter (`The Café Experience`), active filter/action buttons, and footer anchor.
- **Muted Olive (`#78836A`)**: Chapter numerals and quiet curatorial labels.
- **Warm Brown (`#795B43`)**: Captions, secondary notes, and earth warmth.
- **Charcoal (`#25251F`)**: Primary editorial ink with high contrast (`>= 4.5:1`).

### Typography
- **Display & Headings**: `Cormorant Garamond` (400 / 500 / italic) with balanced wrapping (`text-wrap: balance`).
- **Body, Navigation & Metadata**: `Manrope` (300 / 400 / 500 / 600) with generous line-height (`1.75–1.8`) and clean underline hover transitions.

### Section Architecture
1. **Hero**: Full-viewport sunlit veranda photograph, measured forest scrim, *"A little space to slow down."*, and smooth explore anchor.
2. **About Bēku**: Asymmetric 12-column composition explaining the Kannada meaning of *Bēku* (*"I want"*), drop-cap editorial opening, pull quote, and courtyard photography.
3. **The Café Experience**: Deep forest green sanctuary band with scroll-linked parallax photography.
4. **Bakery & Menu**: Data-driven ledger in `src/data/bekuData.ts` with category filter tabs (`All Offerings`, `Coffee & Botanicals`, `Bakery & Pastries`, `Savory Kitchen`), sticky bakery photography, and zero fabricated prices.
5. **The Bookstore**: Vertical reading-corner frame paired with an interactive shelf explorer (`Fiction & Poetry`, `Queer & Independent Literature`, `Art & Monographs`, `Postcards & Local Craft`).
6. **Community & Events**: Evening book reading photography, three editorial event pillars, and a direct link to `@beku.blr`.
7. **Visual Journal (Gallery)**: Mixed portrait and landscape frames with hover zoom and keyboard-accessible lightbox inspection.
8. **Location & Contact**: Complete JP Nagar address, verified opening hours (`11:00 AM – 11:00 PM` daily), Google Maps directions, phone (`+91 90087 98842`), Instagram, and one-click address copy.
9. **Footer**: Quiet dark-green anchor with navigation mirror and business details.
