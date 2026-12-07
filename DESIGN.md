# Design System: PT Mudapedia Digital Indonesia

## Design Read
Reading this as: Web3 & blockchain agency company profile for Indonesian crypto and business founders, in a Dark Web3 Editorial style, dial ENERGY 2 / RHYTHM 3 / MOTION 3.

## Brand Identity & Visual Direction
- **Entity**: PT Mudapedia Digital Indonesia (MUDAPEDIA), Banyuwangi, Jawa Timur.
- **Voice**: Technical, authoritative, transparent, Indonesian-first business clarity without hype buzzwords.
- **Visual Motif**: Monospace ledger index tags (`01 //`, `[SOLANA]`) and clean 1px architectural borders evoking smart-contract blocks and technical documentation.

## Color Palette (WCAG AA Verified)
- **Neutrals (Canvas & Surfaces)**:
  - `--bg-base`: `#070B11` (Primary canvas)
  - `--bg-surface`: `#0D141F` (Card & section surface)
  - `--bg-surface-2`: `#131D2B` (Elevated tabs, modal body, hover surface)
  - `--border-subtle`: `#1F2D40` (Structural hairlines)
  - `--border-strong`: `#557091` (Interactive component borders, 3.62:1 on `#0D141F`)
  - `--text-primary`: `#F3F6FA` (Headings & primary text, 18.19:1 on `#070B11`)
  - `--text-secondary`: `#B4C0D0` (Body copy, 10.02:1 on `#0D141F`)
  - `--text-muted`: `#8B9BB0` (Metadata & captions, 6.52:1 on `#0D141F`, 5.99:1 on `#131D2B`)
- **Core Brand Colors (2)**:
  - `--brand-navy`: `#0A192F` (Section contrast band)
  - `--brand-indigo`: `#A78BFA` (Enterprise tier distinction & secondary brand ribbon, 6.79:1 on `#0D141F`)
- **Single Deliberate Accent (1)**:
  - `--accent-cyan`: `#22D3EE` (10.22:1 on `#0D141F`; paired with `#041018` foreground at 10.64:1)
  - Reserved for primary CTAs, active network/category selections, and key index markers.

## Typography
- **Display**: `Syne`: geometric, assertive editorial display headings for a Web3 engineering agency.
- **Body**: `Plus Jakarta Sans`: high legibility for Indonesian & English prose across desktop and mobile.
- **Mono**: `IBM Plex Mono`: network tickers, ledger indexes, pricing figures, and operational metadata.

## Radii, Elevation & Motion Caps
- **Radii**: `12px` for primary cards/modals, `8px` for buttons/inputs/sub-cards, `6px` for tags/badges (avoiding uniform pill shapes).
- **Glassmorphism**: Navbar only (`backdrop-blur-md`).
- **Shadow**: Modals and mobile drawer only; sections sit grounded on 1px structural borders.
- **Glow**: None on static cards/badges; crisp `2px solid #22D3EE` focus-visible ring for keyboard navigation.
- **Motion**: Purposeful transitions on tabs, accordions, modals, and two pinned horizontal tracks (Galeri, Harga) that turn long card sets into a guided, spatial sequence. The hero network backdrop drifts and fades with scroll to add depth without pulling focus. Scroll reveals fade/slide section content in and out; the intro loading screen uses one short progress sweep, never a loop. Pin is desktop-only (`hover` + fine pointer, `>=1024px`); touch devices use native scroll-snap. All motion stops under `prefers-reduced-motion: reduce`. Zero endless loops.
- **Assets**: The hero network background is original (`public/site/hero-network.svg`). Logo, building, partner marks, team portraits, and gallery images are self-hosted from the official Mudapedia site under `public/site/`.
