# Design reference

## Process
1. Moodboard in words: 5 adjectives that describe the brand, 5 that do not.
2. Type: one display face plus one text face (or one family with range). Scale with ratio 1.2 to 1.333. Line length 60 to 75 characters. Line height 1.5 for body.
3. Color: neutral ramp (9 steps), one primary, one accent at most, semantic colors (success, warning, error, info). Check contrast 4.5:1 for text, 3:1 for large text and UI.
4. Spacing: 4 or 8 px base scale. Radius and shadow set of 3 sizes each.
5. Tokens in `:root` as CSS variables, with a dark theme only if it is designed, not auto-inverted.

## Layout variety (avoid the template look)
Mix: asymmetric split, full-bleed media, editorial columns, sticky side titles, bento grids with varied cell sizes, timelines, comparison tables, large type sections, overlapping elements, offset grids. Vary section rhythm and background between sections. Never default to three equal columns; use 2, 4, 5, masonry, or a feature list with one dominant item.

## Anti-patterns (reject on sight)
- Purple/indigo/pink gradients, neon glow, glassmorphism everywhere without purpose.
- Emoji as icons or bullets.
- Fake fonts, placeholder fonts, unlicensed fonts, text as images.
- Gradient text headlines, floating blurred orbs, random 3D blobs.
- Stock testimonial faces with invented names, fake logos, fake metrics.
- Identical card grids repeated on every page.
- Em dashes, "Lorem ipsum", "Your Company Name".
- Low-contrast gray-on-gray text, tiny tap targets (under 44px).

## Icons
Use one consistent icon family, one stroke width, SVG inline or sprite, `aria-hidden="true"` when decorative, accessible name when interactive.

## Components to design deliberately
Header and nav (with mobile menu, focus trap), footer (sitemap links, legal links, contact), buttons (all states), forms (labels, errors, success), cards, tables, modals, toasts, empty states, loading skeletons, 404.
