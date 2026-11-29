
---
name: Marine Nutrition DSS
colors:
  surface: '#f7faf8'
  surface-dim: '#d7dbd9'
  surface-bright: '#f7faf8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4f2'
  surface-container: '#ebefed'
  surface-container-high: '#e6e9e7'
  surface-container-highest: '#e0e3e1'
  on-surface: '#181c1b'
  on-surface-variant: '#404847'
  inverse-surface: '#2d3130'
  inverse-on-surface: '#eef1ef'
  outline: '#707977'
  outline-variant: '#bfc8c6'
  surface-tint: '#316763'
  primary: '#003633'
  on-primary: '#ffffff'
  primary-container: '#134e4a'
  on-primary-container: '#87beb8'
  inverse-primary: '#9ad1cb'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#452900'
  on-tertiary: '#ffffff'
  tertiary-container: '#643d00'
  on-tertiary-container: '#f8a110'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b5ede7'
  primary-fixed-dim: '#9ad1cb'
  on-primary-fixed: '#00201e'
  on-primary-fixed-variant: '#144f4b'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f7faf8'
  on-background: '#181c1b'
  surface-variant: '#e0e3e1'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.03em
  display-score:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '800'
    lineHeight: 28px
    letterSpacing: -0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 1.5rem
  margin-desktop: 2.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
  space-2xl: 3rem
---

## Brand & Style

This design system is tailored for an analytical, scientific, and user-centric Decision Support System (SPK) evaluating nutritional value in fish species using AHP (Analytic Hierarchy Process) and TOPSIS (Technique for Order Preference by Similarity to Ideal Solution). 

The visual style blends **Modern Corporate Clarity** with **Organic Marine Sophistication**. It pairs deep emerald oceanic tones with soft aquatic greens, crisp whites, and gentle sage neutrals. 
- **Audience:** Nutritionists, culinary researchers, health-conscious consumers, and academic evaluators who require both algorithmic rigor and immediate, digestible data presentation.
- **Personality:** Authoritative, clinically balanced, serene, intelligent, and fresh.
- **Visual Movement:** Contemporary card-based layout featuring generous inner padding, smooth contours (`rounded-2xl` equivalents), subtle atmospheric gradients, and precision indicators for complex matrix inputs and output scores.

## Colors

The palette establishes an oceanic, clinical, and reassuring environment:

- **Primary (`#134e4a` / `#1b4332` / `#064e3b`):** Deep oceanic emerald teal anchored for navigation headers, active state badges, prominent CTA buttons, and dominant data groupings.
- **Secondary (`#0d9488` / `#14b8a6`):** Vibrant aquatic teal used for active steps, secondary actions, progress bar fills, positive nutritional differentials, and focus outlines.
- **Tertiary (`#f59e0b` / `#d97706`):** Warm amber medal gold specifically reserved for Rank #1 highlights, trophy markers, and selective attention alerts without breaking the serene sea tones.
- **Neutral Surface Palette:**
  - Base Canvas / Background: `#f4f7f5` (pale sage off-white).
  - Main Surface Cards: `#ffffff` (pure crisp white).
  - Structural Borders: `#e2e8f0` and `#e6ede9` (soft sea-mist grey-green).
  - Text Primary: `#0f172a` (slate deep navy-black).
  - Text Muted: `#475569` and `#64748b`.
  - Secondary Accents: `#ecfdf5` (soft mint background tint) and `#f0fdfa` (crisp ice aqua tint).

## Typography

The type system prioritizes mathematical readability and scientific presentation without feeling dry:
- **Headlines (`Plus Jakarta Sans`):** Warm geometric cuts bring contemporary elegance to primary headers, hero cards, and stage markers. High legibility maintains clarity even in dense criteria tables.
- **Body & Numerical Readouts (`Inter`):** Clean, neutral, high-x-height grotesk engine delivering optimal spacing for weight ratios, percentage values, consistency ratios ($CR < 0.1$), and TOPSIS relative closeness coefficients ($V_i$).
- **Tabular Numerics:** For score readouts, ensure tabular figures (`font-variant-numeric: tabular-nums`) are enabled so calculation matrices and ranked tables align predictably.

## Layout & Spacing

The layout utilizes a structured **12-column fluid grid** nested inside a constrained desktop shell (`max-width: 1440px`), mirroring a cockpit-style decision dashboard:
- **Navigation & Sidebar:** Accommodates a vertical side navigation or full top-mast bar anchored by `#134e4a`. On desktop views, sub-menus and secondary panels utilize a 3-to-9 or 4-to-8 asymmetric split.
- **Card Containers:** Multi-step decision flows (`1. Pilih Kriteria`, `2. Masukkan Bobot`, `3. Lihat Hasil`) sit inside distinct, spacious containers with `space-lg` to `space-xl` internal padding.
- **Data Card Arrays:** Five-column responsive distribution on wide screens for fish rankings (Rank 1 through 5), collapsing gracefully to 3 columns on tablet and 1-2 columns on mobile devices.
- **Grid Gutter:** Maintained at `1.5rem` (24px) for desktop data grids, shrinking down to `1.25rem` (20px) on tablet and `1rem` (16px) on mobile for optimal information density.

## Elevation & Depth

To preserve an airy, scientific aesthetic, elevation avoids muddy dropshadows in favor of **Tonal Layers** and **Tinted Ambient Halos**:

- **Level 0 (Canvas):** Flat base `#f4f7f5` with optional decorative soft marine gradients or vector contour underlays.
- **Level 1 (Cards & Data Panels):** `#ffffff` layered with a crisp outline `1px solid #e6ede9` and a whisper shadow: `0 4px 20px -2px rgba(19, 78, 74, 0.04)`.
- **Level 2 (Active/Hovered Card & Modals):** Accentuated boundary `1.5px solid #14b8a6` and an ocean-tinted elevation: `0 12px 28px -4px rgba(19, 78, 74, 0.08), 0 4px 8px -2px rgba(19, 78, 74, 0.04)`.
- **Top Rank Highlighting (Rank #1):** Surrounded by an emerald/gold ambient rim `1.5px solid #10b981` with a delicate inner tint (`#f0fdf4` at 50% opacity), visibly setting the optimal TOPSIS alternative apart from subordinate alternatives.

## Shapes

The design system applies a generous, organic roundedness scale:
- **Base Cards & Major Panels:** `rounded-2xl` (1rem / 16px to 1.5rem / 24px) reflecting modern health-tech and bio-science software.
- **Inputs & Criteria Chips:** `rounded-xl` (0.75rem / 12px) for comfortable click targets and seamless numeric adjustments.
- **Pills, Rank Medals & Action Badges:** Full pill-shapes (`border-radius: 9999px`) for rank markers (1, 2, 3), metric tags (`Nilai Preferensi`), and step progress rings.

## Components

### 1. Stepper & Process Flow
- Circular step indicators (32px x 32px).
- Completed / Current steps: Solid `#134e4a` with crisp white numeric text; connecting track filled with `#0d9488`.
- Inactive steps: Clean white pill outline with slate-400 numbering and muted connectors (`#cbd5e1`).

### 2. Criteria & Weight Input Cards
- Squircle icon containers with soft pastel thematic badges (Water = blue, Protein = coral/orange, Fiber = emerald, Fat = golden amber, Iron = crimson).
- Centered numeric input fields framed by `border: 1.5px solid #e2e8f0` with clear unit labels (`%`) pinned to the right. Focus state transitions to `border-color: #0d9488` with a teal glow ring.

### 3. Total Weight Progress Meter
- Horizontal pill container with animated teal progress bar (`#0d9488`).
- Real-time percentage readouts with immediate validation cues (turning amber if $< 100\%$, emerald teal when $= 100\%$, and crimson if $> 100\%$).

### 4. Ranking Alternative Cards (Fish Cards)
- Individual card modules displaying:
  - Top-left rank badge: Circular pill (Rank 1 in amber `#f59e0b`, Rank 2 in slate `#94a3b8`, Rank 3 in bronze `#b45309`, others in soft grey `#64748b`).
  - High-definition botanical/scientific fish rendering positioned on a neutral white bed.
  - Fish title in `headline-sm` (`#0f172a`).
  - Dark teal pill tag (`#134e4a` / `#1e3a34`) labeled "Nilai Preferensi".
  - Large tabular readout of the TOPSIS score (e.g., `0.892`) in `display-score`.
  - The #1 recommended fish features a distinct outline ring (`#10b981` or `#134e4a`).

### 5. Buttons & Action Elements
- **Primary Action (Proses Rekomendasi):** Deep emerald gradient button (`#134e4a` to `#0d5c3a`) with icon prefix (e.g., search/sparkle icon), rounded-xl, high contrast white text.
- **Secondary Action (Reset / Hitung Ulang):** Subtle light pill (`#f1f5f9` or `#ecfdf5`), dark teal text with rotate icon.

### 6. Nutrition Matrix & Radar Chart Containers
- Specialized comparison tabs for displaying AHP Pairwise Comparison Matrices and TOPSIS normalized $R$ and weighted $V$ matrices in expandable data tables with sticky column headers and zebra striping (`#f8fafc`).