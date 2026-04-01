# Design System: Editorial Sovereignty

## 1. Overview & Creative North Star: The Digital Monograph
The Creative North Star for this design system is **"The Digital Monograph."** We are not building a web app; we are curating a high-end, tactile editorial experience that happens to live on a screen. 

This system rejects the "widgetization" of the modern web. We break the template look by leaning into **Extreme Editorial Minimalism**. This is achieved through intentional asymmetry, where a single headline might occupy a massive left-hand margin, leaving the right side in "active silence" (whitespace). We treat every screen as a printed page in a luxury art publication. The absence of traditional UI furniture (borders, heavy shadows, sans-serif utility fonts) forces the user to engage with the content as the primary interface.

## 2. Colors: Tonal Atmosphere
The palette is a study in warmth and restraint. We move away from the coldness of pure white and the harshness of pure black to create a sophisticated, lived-in feel.

- **Primary Role (#97422a / Terracotta):** Use this sparingly. It is a signature, not a utility. Reserve it for critical calls to action or a single highlighted word in a headline.
- **Surface & Background (#fef8f3 / Warm Off-White):** This is your canvas. It should feel like heavy-weight, unbleached paper.
- **On-Surface (#2C2C2C / Soft Charcoal):** Our primary text color. It provides high legibility without the jarring "digital" vibration of #000000.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections. Layout boundaries must be achieved through **background color shifts** or **massive white space**. Use `surface-container-low` (#f8f3ee) for large sectioning and `surface-container` (#f2ede8) for internal grouping.

### Surface Hierarchy & Nesting
Treat the UI as stacked sheets of fine paper. A card does not "sit" on a page; it is a slightly different stock of paper laid atop another. 
- Use `surface-container-lowest` (#ffffff) for the highest-priority floating elements.
- Use `surface-dim` (#ded9d4) for footers or utility backgrounds to ground the layout.

### Signature Textures
To avoid a "flat" digital feel, use subtle gradients on primary CTAs transitioning from `primary` (#97422a) to `primary-container` (#b65a40). This creates a soft, convex "pill" effect that feels expensive and tactile.

## 3. Typography: The Single-Voice Authority
We use a single typeface: **Playfair Display**. This is a high-contrast serif that demands respect. By removing sans-serif entirely, we eliminate the "functional vs. decorative" divide. Everything is decorative; everything is functional.

- **Display-LG (3.5rem):** Used for "Statement Headlines." Use wide letter-spacing (-0.02em) to maintain its editorial punch.
- **Body-MD (0.875rem):** Our workhorse. Ensure line-height is set to at least 1.6 to prevent the serif strokes from tangling in dense blocks.
- **Label-SM (0.6875rem):** Even the smallest UI hints use Playfair. Use **All-Caps** with increased tracking (0.1em) for micro-copy to ensure it doesn't look like a mistake.

The hierarchy is enforced by scale and weight, never by switching fonts. High contrast between `display-lg` and `body-md` is essential to create the "magazine" rhythm.

## 4. Elevation & Depth: Tonal Layering
Traditional material shadows are too "tech." We achieve depth through atmospheric perspective.

- **The Layering Principle:** Place a `surface-container-lowest` (#ffffff) card on a `surface-container-low` (#f8f3ee) section. This 2% shift in brightness is enough to signal a new layer to the human eye without visual clutter.
- **Ambient Shadows:** For floating modals, use a shadow with a 40px blur, 0px spread, and 4% opacity of `on-surface` (#1d1b19). It should be felt, not seen.
- **Glassmorphism & Depth:** For navigation overlays, use `surface` (#fef8f3) at 80% opacity with a `backdrop-filter: blur(20px)`. This makes the "paper" feel translucent, like vellum.
- **The "Ghost Border" Fallback:** If a distinction is legally or accessibly required, use the `outline-variant` (#dbc1ba) at **15% opacity**.

## 5. Components: The Minimalist Primitives

### Buttons
- **Primary:** Terracotta (#97422a) background, On-Primary (#ffffff) text. **0px corner radius.** Rectangular geometry is mandatory.
- **Secondary:** Transparent background, `on-surface` (#1d1b19) text with a 1px "Ghost Border."
- **Tertiary:** Text-only, underlined with a 2px Terracotta offset.

### Input Fields
- **Styling:** No four-sided boxes. Use a bottom-border only (the "Ghost Border" at 20% opacity). 
- **States:** On focus, the bottom border transitions to Terracotta (#97422a). Helper text should be `body-sm` in `secondary` (#5f5e5e).

### Cards
- **Construction:** Absolutely no borders or shadows. Cards are defined by a background shift to `surface-container-highest` (#e6e2dd).
- **Spacing:** Internal padding must use the `spacing-8` (2.75rem) or `spacing-10` (3.5rem) token. Content needs room to breathe.

### Chips & Tags
- Small caps Playfair Display. Use `surface-container` as the background. They should look like small, physical labels pinned to the page.

### The "Anti-Divider" List
- **Forbid Dividers:** Do not use horizontal lines to separate list items. Use the `spacing-6` (2rem) vertical gap. Separation is achieved through the rhythm of the typography.

## 6. Do's and Don'ts

### Do:
- **Embrace Asymmetry:** Align a headline to the left and the body text to a narrow column on the right.
- **Use Large Margins:** Use `spacing-24` (8.5rem) for page gutters on desktop. 
- **Let it be "Slow":** The design should encourage reading, not scanning. Use the `display-md` scale to force a pause.

### Don't:
- **No Rounded Corners:** `radius-0` is the rule. Every element must be sharp, architectural, and precise.
- **No Sans-Serif Fallbacks:** Even for data-heavy tables, use Playfair Display. Adjust tracking and weight to maintain legibility.
- **No Icon Overload:** Icons should be used as punctuation, not as a replacement for labels. Use thin-stroke (light) icons that match the serif weight.
- **No High-Contrast Borders:** Never use a 100% opaque border. It breaks the "monograph" illusion.

### Accessibility Note:
While we use subtle tonal shifts, ensure that the `on-surface` text on `background` maintains a contrast ratio of at least 7:1. The minimalism must not come at the cost of the user's ability to read the content.