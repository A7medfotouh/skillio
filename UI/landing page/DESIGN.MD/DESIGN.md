---
name: Egyptian CS Bento EdTech
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#474556'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#787588'
  outline-variant: '#c8c4d9'
  surface-tint: '#533bef'
  primary: '#3606d7'
  on-primary: '#ffffff'
  primary-container: '#5038ed'
  on-primary-container: '#d5d0ff'
  inverse-primary: '#c5c0ff'
  secondary: '#5e5d69'
  on-secondary: '#ffffff'
  secondary-container: '#e1deec'
  on-secondary-container: '#62616d'
  tertiary: '#743000'
  on-tertiary: '#ffffff'
  tertiary-container: '#994100'
  on-tertiary-container: '#ffc8ad'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e4dfff'
  primary-fixed-dim: '#c5c0ff'
  on-primary-fixed: '#140067'
  on-primary-fixed-variant: '#3910d9'
  secondary-fixed: '#e3e1ee'
  secondary-fixed-dim: '#c7c5d2'
  on-secondary-fixed: '#1b1b24'
  on-secondary-fixed-variant: '#464651'
  tertiary-fixed: '#ffdbca'
  tertiary-fixed-dim: '#ffb690'
  on-tertiary-fixed: '#341100'
  on-tertiary-fixed-variant: '#783200'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 52px
  display-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '800'
    lineHeight: 40px
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 42px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 34px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 34px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 26px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-mobile: 0.75rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system is tailored specifically for Egyptian Computer Science and Software Engineering university students navigating modern tech curricula, coding challenges, and career readiness. The identity balances high academic rigor with an approachable, contemporary peer-learning vibe.

### Emotional Tone & Atmosphere
- **Empowering & Lucid:** Complex algorithmic concepts, system design diagrams, and syntax trees are framed within high-legibility Bento layouts that minimize cognitive load.
- **Vibrant & Forward-Looking:** The electric indigo palette juxtaposed with clean slate neutrals creates an optimistic, ambitious software engineering hub.
- **RTL-Native & Geographically Rooted:** Designed fundamentally with a right-to-left (RTL) mindset, offering seamless bilingual fluidity between Arabic instruction and Latin codebase notations.

### Design Movement
- **Modern Clean Bento Grid:** Content is compartmentalized into discrete, highly structured modular containers with generous corner smoothing, whisper-light borders, and subtle elevation layers.
- **Tactile Softness:** Balanced by gentle lavender tints and 20px–24px outer radii, keeping tech education welcoming rather than sterile or intimidating.

## Colors

The palette leverages an authoritative yet energized violet-indigo as its anchor, balanced by soft atmospheric lavender and crisp slate-gray scaffolding.

### Core Roles
- **Primary (`#5038ED`):** The engine of primary actions, active tabs, progress bars, and high-impact focal points. Hover state shifts deeper to `#4128CC`. When primary text renders over lavender surfaces, `#3B22B8` is mandated to sustain WCAG AAA contrast.
- **Secondary / Container Accent (`#F4F1FF`):** Soft lavender surface fill for secondary modules, code syntax highlighting backgrounds, and highlighted bento cells. Paired with structural border `#D9CEFF`.
- **Tertiary Accent (`#F97316`):** Vibrant energetic orange utilized for streaks, assignment deadlines, hot topics, and skill badges. All typography rendered over orange badges uses `#0F172A` for high-contrast legibility.
- **Neutral Scaffold:**
  - Page Canvas: `#F8FAFC` (cool slate-tinted white preventing monitor glare during late-night study).
  - Surface / Card Background: `#FFFFFF`.
  - Body Text: `#0F172A` (deep slate navy).
  - Secondary Text: `#475569`.
  - Muted Meta & Placeholders: `#64748B`.
  - Structural Hairlines & Borders: `#E2E8F0`.

### Feedback Tokens
- **Success:** `#166534` text on `#DCFCE7` background (passing test suites, completed modules).
- **Warning:** `#92400E` text on `#FEF3C7` background (upcoming deadlines, suboptimal runtime warnings).
- **Error:** `#991B1B` text on `#FEE2E2` background (syntax errors, failed unit tests).

## Typography

The typographic hierarchy accommodates a hybrid linguistic model: **Cairo** for all Arabic UI strings, conceptual explanations, and instructional prose, alongside **Plus Jakarta Sans** for alphanumeric metrics, technical indices, timestamps, and brand lockups.

### Font Family Allocations
- **Cairo:** Primary interface script for all Arabic content. Set line-height 10–15% taller than Latin baselines to preserve diacritics and Arabic descenders without clipping.
- **Plus Jakarta Sans:** Numerical metrics, badges, code runtimes, scores, and Latin brand marks. Its crisp geometry blends with Cairo's open proportions.

### Typographic Principles
- Keep headline line heights deliberate (`1.3` to `1.4`) to prevent multi-line Arabic titles from overlapping.
- Numerical statistics in Bento cells (e.g., "98% Accuracy", "O(n log n)") use bold geometric tracking from Plus Jakarta Sans, while adjacent labels use Cairo Medium.

## Layout & Spacing

Layouts are anchored on an asymmetric, fluid Bento Grid system that adapts to complex data dashboards, lecture notes, and IDE sidebars.

### Grid & Breakpoints
- **Desktop (1200px+):** 12-column responsive fluid grid. Bento modules span variable spans (e.g., 8-col lecture video + 4-col terminal, or 4-col metric cards). Outer margins: `2rem` (32px), column gutters: `1.25rem` (20px).
- **Tablet (768px – 1199px):** 8-column layout. Bento cards reflow to symmetric 4-col pairs or full 8-col blocks. Outer margins: `1.5rem` (24px), gutters: `1rem` (16px).
- **Mobile (320px – 767px):** 4-column single-stack flow. Outer margins: `1rem` (16px), gutters: `0.75rem` (12px). Horizontal card carousels are leveraged for compact progress lists.

### RTL Spacing Axioms
- Directionality is globally flipped to `dir="rtl"`.
- Margins and paddings employ inline logical tokens (`padding-inline-start`, `margin-inline-end`).
- Lead icons in input fields or callouts stay pinned to the right edge, while chevron disclosure arrows orient leftward to represent forward navigation.

## Elevation & Depth

Visual hierarchy emphasizes clean, tactile modularity rather than heavy drop shadows. Surfaces feel featherlight, floating naturally over the `#F8FAFC` foundation.

### Shadow Recipe
- **Resting Bento Card:** Thin slate border (`1px solid #E2E8F0`) reinforced with subtle ambient elevation:
  `box-shadow: 0 1px 3px 0 rgba(15, 23, 42, 0.03), 0 4px 12px 0 rgba(15, 23, 42, 0.04);`
- **Hovered / Interactive Card:** Elevated state lifts subtly:
  `box-shadow: 0 10px 25px -4px rgba(80, 56, 237, 0.08), 0 4px 6px -2px rgba(15, 23, 42, 0.03);`
  Border shifts slightly to `#D9CEFF`.
- **Floating Modals & Code Drawers:**
  `box-shadow: 0 20px 35px -8px rgba(15, 23, 42, 0.12), 0 1px 3px 0 rgba(15, 23, 42, 0.04);`

### Surface Layering
1. **Base Layer:** `#F8FAFC` (Canvas).
2. **Structural Bento Cell:** `#FFFFFF` surface with `#E2E8F0` border.
3. **Highlighted Bento Cell:** `#F4F1FF` surface with `#D9CEFF` border.
4. **Interactive Action Layer:** `#5038ED` solid overlay with zero shadow at rest, gaining soft primary glow on focus (`0 0 0 4px rgba(80, 56, 237, 0.2)`).

## Shapes

The geometric signature is defined by prominent, pillowy Bento corners that soften the technical nature of computer science tools.

### Corner Radius System
- **Bento Containers & Major Cards:** Fixed at `20px` to `24px` (`rounded-xl` to custom `1.5rem`), lending the signature modular aesthetic.
- **Inner Controls (Inputs, Buttons, Dropdowns):** `12px` to `16px` (`rounded-lg`), establishing visual family continuity with parent containers without wasting inner hit area.
- **Pill Badges & Meta Tags:** Full pill rounding (`9999px`) to immediately signal interactive or status categorization.

## Components

### Buttons
- **Primary:** Background `#5038ED`, text `#FFFFFF`, radius `12px`, padding `12px 24px`. Hover: `#4128CC`. Focus ring: `3px solid rgba(80, 56, 237, 0.3)`.
- **Secondary:** Background `#F4F1FF`, text `#3B22B8`, border `1px solid #D9CEFF`. Hover: `#ECE6FF`.
- **Ghost / Tertiary:** Background transparent, text `#475569`. Hover: `#F1F5F9`, text `#0F172A`.

### Bento Cards
- Standard modules feature white `#FFFFFF` backgrounds, `20px` or `24px` border radius, and `1px solid #E2E8F0`. Padding defaults to `space-lg` (24px) for desktop and `space-md` (16px) for mobile.
- Highlight modules feature `#F4F1FF` fill with a `#D9CEFF` border and `#3B22B8` accent titles.

### Badges & Status Chips
- **Accent Badge (Hot / Streak):** Background `#F97316`, text `#0F172A`, font Plus Jakarta Sans bold, radius `9999px`, padding `4px 10px`.
- **Status Indicators:**
  - *Completed:* `#166534` text on `#DCFCE7` fill.
  - *Pending / Review:* `#92400E` text on `#FEF3C7` fill.
  - *Bug / Failure:* `#991B1B` text on `#FEE2E2` fill.

### Input Fields
- Background `#FFFFFF`, border `1.5px solid #E2E8F0`, corner radius `12px`, text `#0F172A`, placeholder `#64748B`.
- Active/Focused: Border `#5038ED`, outline box-shadow `0 0 0 3px rgba(80, 56, 237, 0.15)`. Text aligned to the right by default for Arabic input.

### Selection Controls
- **Checkboxes & Radios:** Size `20px`, border `2px solid #CBD5E1`, radius `6px` (checkbox) / `9999px` (radio). Checked state fills `#5038ED` with white checkmark.

### Domain-Specific Components
- **Code Snippet / Terminal Bento:** Inverted dark slate card (`#0F172A`) with `20px` radius, monospace text (`JetBrains Mono`), and Latin LTR code orientation inside an RTL surrounding layout.
- **Streak & Activity Meter:** Pill-shaped multi-segment bar displaying weekly code commits and problem submissions using `#5038ED` and `#F97316`.