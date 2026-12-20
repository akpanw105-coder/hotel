---
name: "Ekorinim House, Calabar — Contemporary African Luxury"
description: "Editorial, restrained hospitality design system for Ekorinim House, Calabar — taupe, cream, warm white, and espresso."
---

## Overview

**Ekorinim House, Calabar** embodies **Contemporary African Hospitality Meets International Luxury** — international hospitality restraint paired with contemporary Nigerian architectural warmth. Designed for discerning business travellers, couples, families, and international guests visiting Calabar, Cross River State, the interface communicates confidence through generous whitespace, large-format architectural and human photography, and disciplined editorial typography.

The visual direction draws on the calm spaciousness of Aman Resorts, the editorial serif hierarchy of The Upper House, the refined hospitality of The Peninsula, and the booking clarity of Four Seasons. Every screen — from customer room discovery and the AI concierge to the receptionist desk — shares one unified, low-noise visual system.

## Colors

The palette is strictly disciplined around **Warm White (`#FAF8F4`)**, **Cream (`#EAE2D8`)**, **Espresso (`#302720`)**, and **Taupe (`#77675C`)**, with subtle tonal variations only where needed for contrast, fine borders, and supporting text. No forest green, olive green, champagne-gold, gradients, or competing accent colours are permitted.

- **Warm White (`#FAF8F4`):** Dominant editorial canvas and primary background.
- **Cream (`#EAE2D8`):** Selective section separation, quiet secondary bands, and tonal framing.
- **Espresso (`#302720`):** Primary typography, navigation, and key actions.
- **Taupe (`#77675C`):** Secondary accents, subtle metadata, and architectural borders.
- **Soft White (`#FFFFFF`):** Elevated booking panels, room cards, and the concierge drawer.

```yaml
colors:
  warm-white: "#FAF8F4"
  cream: "#EAE2D8"
  espresso: "#302720"
  taupe: "#77675C"
  soft-white: "#FFFFFF"
  light:
    primary: "#302720"
    on-primary: "#FFFFFF"
    primary-container: "#EAE2D8"
    on-primary-container: "#302720"
    secondary: "#77675C"
    on-secondary: "#FFFFFF"
    secondary-container: "#F4EFE8"
    on-secondary-container: "#302720"
    surface: "#FAF8F4"
    surface-dim: "#EAE2D8"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4EFE8"
    surface-container: "#EAE2D8"
    surface-container-high: "#E1D7CB"
    on-surface: "#302720"
    on-surface-variant: "#5D5047"
    outline: "#77675C"
    outline-variant: "#DDD3C7"
    error: "#93000A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#690005"
    success: "#302720"
    on-success: "#FFFFFF"
```

## Typography

Two complementary font families establish an unmistakable editorial hierarchy: **Cormorant Garamond** for display and section headings, and **DM Sans** for body copy, navigation, tabular pricing, and operational controls.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 42px
    fontWeight: 500
    lineHeight: 50px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 34px
    fontWeight: 500
    lineHeight: 42px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.4px
  label-md:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.6px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

The customer-facing platform uses a **Fixed-Max-Width Editorial Grid** (max `1280px` with `12` columns on desktop, `8` on tablet, `4` on mobile) grounded on an `8px` spacing scale. Sections breathe generously (`80px`–`112px` vertical rhythm on desktop) so photography and typography never feel crowded.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-md: 64px
  section-lg: 96px
  page-margin: 24px
  page-margin-desktop: 48px
```

## Elevation & Depth

Hierarchy is achieved through **Tonal Layering and Hairline Rules**, never heavy drop shadows or glassmorphism. Warm white (`#FAF8F4`) serves as the base canvas, soft white (`#FFFFFF`) lifts interactive booking panels and the concierge drawer, and cream (`#EAE2D8`) defines selective section separation, `1px` structural borders, and quiet secondary bands.

## Shapes

Corner radii are crisp and architectural — subtle rounding (`2px`–`6px`) keeps buttons, inputs, and photography frames refined rather than bubbly.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained, tactile, and purposeful. Hover states and focus rings respond immediately (`150ms`), while drawers and concierge panels enter with a calm deceleration (`280ms`). Nothing loops, bounces, or floats continuously.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Calm, gracious, and assured — like a seasoned luxury hotelier in Calabar. Never salesy, never robotic, never reliant on clichés like "Elevate" or "Seamless".
- **Capitalisation:** Sentence case for body copy, form labels, and conversational prompts; understated title case for room categories and primary navigation.
- **Pricing & Currency:** Transparent Nigerian Naira (`₦`) formatting with `tabular-nums` (e.g. `₦85,000 / night`) and clear tax/fee breakdowns prior to confirmation.
- **Do's and Don'ts:**
  - **Do** feature exclusively authentic Black African / Nigerian guests and hospitality professionals in natural, contemporary settings.
  - **Do** keep the AI concierge discreetly docked until opened.
  - **Don't** use rounded SaaS cards for every section, decorative floating badges, fake star ratings, or fabricated testimonials.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
