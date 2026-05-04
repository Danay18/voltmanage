---
name: Grid Professional
colors:
  surface: '#faf8ff'
  surface-dim: '#dad9e1'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3fa'
  surface-container: '#eeedf4'
  surface-container-high: '#e9e7ef'
  surface-container-highest: '#e3e1e9'
  on-surface: '#1a1b21'
  on-surface-variant: '#444651'
  inverse-surface: '#2f3036'
  inverse-on-surface: '#f1f0f7'
  outline: '#757682'
  outline-variant: '#c5c5d3'
  surface-tint: '#4059aa'
  primary: '#00236f'
  on-primary: '#ffffff'
  primary-container: '#1e3a8a'
  on-primary-container: '#90a8ff'
  inverse-primary: '#b6c4ff'
  secondary: '#0060ac'
  on-secondary: '#ffffff'
  secondary-container: '#64a8fe'
  on-secondary-container: '#003c70'
  tertiary: '#4b1c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#6e2c00'
  on-tertiary-container: '#f39461'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b6c4ff'
  on-primary-fixed: '#00164e'
  on-primary-fixed-variant: '#264191'
  secondary-fixed: '#d4e3ff'
  secondary-fixed-dim: '#a4c9ff'
  on-secondary-fixed: '#001c39'
  on-secondary-fixed-variant: '#004883'
  tertiary-fixed: '#ffdbcb'
  tertiary-fixed-dim: '#ffb691'
  on-tertiary-fixed: '#341100'
  on-tertiary-fixed-variant: '#773205'
  background: '#faf8ff'
  on-background: '#1a1b21'
  surface-variant: '#e3e1e9'
typography:
  h1:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: -0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 20px
  margin-page: 32px
---

## Brand & Style

The design system is engineered for precision, reliability, and clarity. It targets facility managers and energy analysts who require high-density data visualization without cognitive overload. The brand personality is authoritative yet accessible, evoking a sense of stable infrastructure and modern efficiency.

The chosen style is **Corporate / Modern**, characterized by a rigorous adherence to hierarchy and functional aesthetics. It utilizes a structured approach to information density, ensuring that critical electrical metrics are prioritized through deliberate use of whitespace and high-contrast status indicators. The interface remains calm and focused, facilitating long-duration monitoring tasks through a balanced, systematic UI.

## Colors

The color palette is anchored by Deep Blue (#1E3A8A) to establish trust and professional rigor. Secondary Light Blue (#60A5FA) is utilized for interactive elements, primary action states, and data series in charts. 

Neutral Grays provide the structural foundation: #F3F4F6 is the primary canvas background, while #374151 is reserved for secondary text and iconography. Functional colors—Warning Orange and Alert Red—are used sparingly but with high saturation to ensure immediate recognition of electrical faults or consumption spikes. All color applications must pass AA contrast ratios for accessibility against white and light-gray surfaces.

## Typography

This design system utilizes **Inter** for its exceptional legibility in data-heavy environments. The typeface's tall x-height and distinct character shapes ensure that numerical values—crucial for energy monitoring—are easily distinguishable.

Hierarchy is maintained through weight rather than dramatic size shifts. Headings use semi-bold and bold weights to anchor page sections, while body text remains in regular weights for sustained reading comfort. A specific "data-mono" style is applied to technical metrics and timestamps, leveraging Inter's rhythmic spacing to keep tabular data aligned and scannable.

## Layout & Spacing

The layout utilizes a **Fluid Grid** system based on a 12-column structure, allowing the dashboard to adapt from tablet views to ultra-wide monitoring stations. A base-4 spacing scale ensures mathematical consistency across all components.

Main content areas are housed in cards with 24px internal padding (lg). Gutters between widgets are set to 20px to provide clear visual separation while maintaining high information density. Sidebars are fixed at 280px, while the main viewing area expands to fill the viewport, ensuring that complex energy charts have maximum horizontal real estate for time-series analysis.

## Elevation & Depth

Depth is communicated through **Tonal Layers** combined with **Ambient Shadows**. The background uses a subtle off-white (#F9FAFB), while interactive cards and containers are pure white (#FFFFFF). 

Shadows are used purposefully to indicate interactivity and hierarchy:
- **Low Elevation:** 1px border (#E5E7EB) with no shadow for static decorative elements.
- **Medium Elevation:** A soft, 8px blur with 4% opacity (Primary Deep Blue tinted) for standard dashboard cards.
- **High Elevation:** A 16px blur with 8% opacity for active dropdowns, modals, and hovered states.

This approach creates a clear distinction between the "floor" of the application and the "interactive" objects floating above it.

## Shapes

The shape language is defined by **Rounded (level 2)** corners, creating a modern and approachable feel that softens the "industrial" nature of electrical data. 

- **Standard components** (Buttons, Inputs, Cards): 8px (0.5rem) radius.
- **Large containers** (Modals, Feature panels): 16px (1rem) radius.
- **Status Badges & Chips**: Full pill-shaped rounding for maximum distinction from square-edged data cells.

This consistent rounding creates a cohesive visual thread throughout the system, ensuring that even complex widgets feel part of a unified suite.

## Components

### Buttons & Actions
Primary buttons use the Deep Blue (#1E3A8A) background with white text. Secondary actions use the Light Blue (#60A5FA) as a subtle ghost-border or a light tinted background. Buttons feature a subtle 2px vertical offset shadow to provide a tactile "pressable" feel.

### Cards & Monitoring Widgets
The central building block of the system. Cards feature a white background, 8px rounded corners, and a subtle light-gray border. Headers within cards should have a 1px bottom border and contain the widget title in `label-md` and any relevant time-range filters.

### Form Fields & Inputs
Inputs use a white background with a 1px border (#D1D5DB). Upon focus, the border transitions to Primary Deep Blue with a 3px soft outer glow. Labels are positioned above the field using `body-sm` in Neutral Gray.

### Status Badges
Badges use high-contrast combinations:
- **Active/Normal:** Light blue tint with Deep Blue text.
- **Warning:** Light orange tint with Warning Orange text.
- **Critical:** Light red tint with Alert Red text.
All badges use `label-sm` with uppercase lettering for maximum visibility.

### Interactive Charts
Line and area charts should utilize Secondary Light Blue for the primary data series. Grid lines within charts are set to a faint #F3F4F6. Tooltips are dark-themed (#374151) with white text to pop against the light dashboard surfaces, providing precise data point readouts on hover.

### Data Tables
Tables should avoid heavy borders. Use subtle horizontal dividers and alternating row highlights (Zebra striping) using #F9FAFB. Numerical data should be right-aligned to allow for easy vertical comparison of consumption values.