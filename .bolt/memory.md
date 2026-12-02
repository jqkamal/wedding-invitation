# Project memory

## Product intent & audience

- Luxury digital Islamic wedding invitation website — single-page, full-screen vertical scrolling experience.
- Couples: Zahra & Daanish (initials D & Z on wax seal).
- Audience: wedding guests on mobile (iPhone-first) and desktop.
- Goal: feels like a premium digital wedding card, not a generic template.

## Brand personality & voice

- Elegant, ornate, reverent; Islamic wedding aesthetic.
- Formal wording for invitation/schedule sections; warm welcome tone elsewhere.
- Quran verse (30:21) featured in Arabic + English translation.

## Visual design & UX direction

- Palette: warm ivory `#FFF9F0`, champagne gold `#C6A15B`, soft beige `#EDE1CF`, white/cream gradients.
- Typography: serif for headings, script for names, sans for body (Google Fonts).
- Decorative art is hand-drawn inline SVG (gold flourishes, Islamic patterns, arch frames, wax seal) — crisp and self-contained.
- Sections: 1) Opening envelope with wax seal + flap open animation, 2) Welcome (names, verse, frame), 3) Scratch-to-reveal date cards (canvas-based, touch + mouse), 4) Formal invitation (names, parents, ornaments), 5) Vertical golden timeline (Nikah, Reception, Dinner), 6) Live countdown, 7) Venue + embedded Google Maps + Get Directions, 8) Dress code image gallery.
- FX: floating golden particles, falling petals, scroll-reveal, glow effects via Framer Motion.
- Floating circular music play/pause button; starts after envelope opens to satisfy autoplay restrictions.
- Page scroll locked until envelope opens.
- Mobile-first, no horizontal overflow.

## Decisions, constraints & rationale

- Stack: Vite + React + JavaScript, custom CSS, Framer Motion, Lucide React.
- Plain JS — PropTypes disabled in lint config.
- Central config file holds all editable content (names, dates, hijri date, venue, map link, music track, gallery images) so customization doesn't touch components.
- Reusable components split into separate files; shared Ornaments and FX wrappers.
- Stock photo service (Pexels) was down during build — dress-code gallery uses Unsplash links as fallback; ornaments are SVG instead of raster assets.
- `GeometricPattern` component removed (unused).

## Open questions & assumptions

- Unsplash gallery images may need replacement if they fail to load; alternatively a hand-drawn SVG gallery.
- Music track asset path assumed configurable via config file.
- Wedding date/countdown target assumed set in config (not shown in conversation).
- Map embed uses Google Maps iframe via configurable link.