# Design System: Editorial Minimalism & Analog Warmth

## 1. Overview & Creative North Star
**The Creative North Star: "The Tactile Archive"**

This design system is not a digital interface; it is a curated publication. We are moving away from the "software" look to embrace the "object" look. The goal is to evoke the feeling of a high-end, heavy-stock independent magazine. 

To break the "template" feel, we prioritize **intentional asymmetry**. Layouts should feel like they were hand-placed by a master typographer. We use generous, almost "wasteful" margins to signal luxury and breathing room. By overlapping serif display type with sans-serif utility notes and using the terracotta accent as a structural "thread," we create a rhythmic experience that feels human, warm, and authoritative.

---

## 2. Colors & Surface Philosophy
The palette is rooted in natural pigments: clay, sage, and charcoal. We avoid sterile whites and harsh blacks.

### The "No-Line" Rule
Standard 1px borders are strictly prohibited for sectioning content. To define boundaries, use **Background Color Shifts**. For example, a `surface-container-low` section should sit directly on a `surface` background. The shift in tone provides all the structure the eye needs without the visual clutter of a line.

### Surface Hierarchy & Nesting
Treat the UI as stacked sheets of fine paper. 
- **Base Layer:** `surface` (#fef8f2)
- **Nested Content:** Use `surface-container` tiers to create depth. A card should use `surface-container-lowest` to "recede" or `surface-container-high` to "elevate."
- **Glass & Texture:** For floating navigation or modal overlays, use **Glassmorphism**. Apply `surface-container` at 80% opacity with a `20px` backdrop-blur. This allows the "analog warmth" of the background to bleed through, softening the interface.

### Signature Textures
Main CTAs and Hero backgrounds should utilize a subtle linear gradient transitioning from `primary` (#97422a) to `primary-container` (#b65a40) at a 45-degree angle. This adds "soul" and depth that flat color cannot replicate.

---

## 3. Typography
Typography is our primary visual tool. We use a high-contrast scale to create an editorial hierarchy.

*   **Display (Playfair Display, 700):** The voice of the brand. Use for H1 and high-impact quotes. It should feel oversized and confident.
*   **Headlines (DM Sans, 500/600):** The structural guide. Used for H2-H4 to provide a clean, modern counterpoint to the serif display.
*   **Body (DM Sans, 400):** Optimized for readability. Set with generous line-height (1.6) to maintain the "airy" feel.
*   **Accent/Utility (JetBrains Mono, 400):** Used for metadata, labels, and small "asides." The monospace nature adds a technical, "draft-like" quality to the analog warmth.

---

## 4. Elevation & Depth
We eschew the "Material" look for **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by stacking. A `surface-container-lowest` card on a `surface-container-low` background creates a soft, natural lift.
*   **Ambient Shadows:** For floating elements (Modals, Popovers), use a shadow color tinted with the `on-surface` hue.
    *   *Shadow Specs:* `0 20px 40px rgba(85, 66, 61, 0.06)` — The blur must be large and the opacity extremely low (below 8%).
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` token at **15% opacity**. High-contrast, 100% opaque borders are forbidden.
*   **The Signature Accent:** For key elements (Featured cards, pull quotes), use a **2px solid left border** in `primary` (#97422a). This is the only "hard line" permitted in the system.

---

## 5. Components

### Buttons
*   **Primary:** Background: `primary` gradient. Text: `on-primary`. Radius: `0.25rem`. No border.
*   **Secondary:** Background: `secondary-container`. Text: `on-secondary-container`. 
*   **Tertiary/Ghost:** Text: `on-surface`. No background. Use `JetBrains Mono` for the label to distinguish from body text.

### Cards & Lists
*   **Rule:** No dividers. Use **Spacing Scale 8** (2.75rem) or a shift to `surface-container-highest` to separate list items. 
*   **Interaction:** On hover, a card should not "lift" with a shadow; it should subtly shift background color from `surface` to `surface-container-low`.

### Inputs
*   **Style:** Minimalist underline only. Use `outline-variant` at 20% opacity. 
*   **Focus State:** The underline transitions to `primary` (#97422a) with a 2px weight.

### The "Editorial Quote" (Signature Component)
A block of `headline-lg` text (Playfair Display) with a `primary` left border and a `label-md` (JetBrains Mono) attribution below it. High whitespace top and bottom (Spacing 16).

---

## 6. Do’s and Don’ts

### Do
*   **Use Asymmetry:** Place a small label (JetBrains Mono) far to the left of a large heading to create tension.
*   **Embrace "Empty" Space:** If a section feels crowded, double the padding using **Spacing Scale 20**.
*   **Focus on Type:** Let the typography do the work. If you find yourself adding an icon, ask if a better typeface choice could solve it.

### Don’t
*   **No Stock Photos:** Use grain-heavy, high-contrast original photography or no imagery at all.
*   **No Standard Grids:** Avoid the "12-column" look. Align elements to a central "spine" or stagger them to mimic a magazine spread.
*   **No Pure Black:** Never use #000000. Use `on-background` (#1d1b18) for all dark elements to maintain the analog warmth.