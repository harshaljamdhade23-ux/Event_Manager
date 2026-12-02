---
name: "CampusConnect Design System"
description: "A crisp, student-first light-mode design system for campus event discovery and registration built on an 8px grid, Violet accents, and clear typographic hierarchy."
---

## Overview

CampusConnect is a modern campus event discovery and registration platform built for university students. The interface feels welcoming, energetic, and effortless to scan—combining a clean light-slate canvas with crisp white event cards, bold Dark Navy typography, and a signature Violet brand accent. Every screen prioritizes scannability, clear status feedback (Emerald Green for confirmed registrations, Coral for capacity alerts), and generous 8px-grid breathing room.

## Colors

The palette preserves the exact CampusConnect brand tokens across a light-mode canvas, paired with tonal container tints for badges, pills, and borders:

- **Primary Brand (`violet`):** `#6D5EF8` for primary actions, active filter chips, and brand highlights.
- **Background (`background`):** `#F8FAFC` light slate-white canvas, paired with `#FFFFFF` (`surface`) for elevated cards and the persistent top navigation bar.
- **Text (`navy` & `slate`):** `#111827` Dark Navy for headings and primary copy; `#475569` Slate for metadata, secondary descriptions, and subtle labels.
- **Semantic Status (`emerald` & `coral`):** `#10B981` Emerald Green for registered/confirmed states; `#F97360` Coral for full-capacity warnings and urgent seat alerts.

```yaml
colors:
  violet: "#6D5EF8"
  violet-hover: "#5543DF"
  violet-container: "#F3EEFF"
  on-violet-container: "#2600A1"
  background: "#F8FAFC"
  surface: "#FFFFFF"
  surface-muted: "#F1F5F9"
  navy: "#111827"
  slate: "#475569"
  slate-muted: "#6A788D"
  outline: "#E2E8F0"
  outline-strong: "#CBD5E1"
  emerald: "#10B981"
  emerald-dark: "#006C49"
  emerald-container: "#E6FAF2"
  coral: "#F97360"
  coral-dark: "#A8382A"
  coral-container: "#FFEDEA"
  white: "#FFFFFF"
  disabled-bg: "#E2E8F0"
  disabled-text: "#475569"
```

## Typography

CampusConnect pairs **Alata** for geometric, friendly display and section headlines with **Instrument Sans** for crisp, highly legible UI labels, event metadata, and body copy, plus **Spline Sans Mono** for student emails or numeric capacity codes where needed.

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Alata"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The layout uses a centered **max-w-6xl (1152px)** container on desktop with `24px` horizontal page padding (`16px` on mobile) and a **3-column responsive grid** (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) for the Event Catalog. Every spacing decision adheres strictly to the **8px grid** (`8px`, `16px`, `24px`, `32px`, `48px`), with `4px` reserved for tight icon-to-label micro-gaps.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
```

## Elevation & Depth

Cards and interactive containers sit on `#FFFFFF` (`surface`) over the `#F8FAFC` (`background`) canvas, separated by crisp `1px` `outline` borders (`#E2E8F0`) and subtle ambient shadows (`shadow-sm` resting, `shadow-md` on hover) rather than heavy drop shadows. The sticky top navigation bar uses a solid `#FFFFFF` surface with a `1px` bottom border.

## Shapes

Corner radii follow a strict two-tier functional hierarchy: **12px** (`rounded-card`) for cards, banners, and confirmation panels; **8px** (`rounded-button`) for buttons, search inputs, and icon badges; and **full pill** (`rounded-full`) for category filter chips, status badges, and the student email pill.

```yaml
rounded:
  button: 8px
  card: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Button hovers, filter chip toggles, and card border highlights transition in `150ms` with `ease-out`, while subtle card lift (`-translate-y-0.5`) uses GPU-composited `transform` and `opacity` only. All motion respects `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is direct, friendly, and student-oriented. Headings use sentence case with clear action-oriented phrasing ("Find your next campus experience."). Buttons use concise verb phrases ("Register Now", "View Details →", "Go to My Registrations"). Dates use short month-day-year or month-day formats ("Apr 12, 2025", "12 Nov"), and capacity badges always state exact remaining seats ("8 seats left").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
