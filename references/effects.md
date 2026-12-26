# Signature effects catalogue

Pick 1 or 2 that fit the brand story. Each must: run at 60fps (animate only `transform` and `opacity` where possible), degrade gracefully, respect `prefers-reduced-motion: reduce` (replace with static or fade), work on touch, and never block content or reading. Lazy load effect code. Keep effect JS under about 20 KB gzipped per effect.

| Effect | Good for | Approach |
|---|---|---|
| Glass shatter | Hero reveal, error or transition moments | Canvas or SVG clip-path polygons (Voronoi/Delaunay) that fracture and fall on click or scroll; static image fallback |
| Silk page | Fashion, luxury, wellness | WebGL fragment shader noise flow (OGL or three.js) as hero background; CSS gradient fallback in brand colors |
| Flashlight mode | Portfolios, dark storytelling, reveal of hidden content | Radial mask following pointer using CSS `mask-image` and `--x/--y` custom properties; on touch use tap or auto-drift |
| Pour scroll | Beverage, food, liquid products | Scroll-linked (`animation-timeline: scroll()` or GSAP ScrollTrigger) liquid shape via SVG path morph or canvas fill |
| Pond ripple | Water, spa, calm brands | WebGL ripple on pointer or click via displacement map shader on an image |
| Photo trail | Creatives, galleries, agencies | Pointer movement spawns image elements that fade and scale; pool and recycle nodes, cap count |
| Sunset scroll | Travel, hospitality, storytelling | Scroll-linked background color and sky position interpolation across sections using CSS variables |
| Follow text | Hero, cursor-led interactions | Letters or words follow the cursor with spring easing (staggered `transform`); disable on touch |
| Book flip | Menus, catalogs, magazines, portfolios | CSS 3D transforms with `perspective` and `rotateY`, or StPageFlip; keyboard arrows plus buttons, accessible text alternative |
| Liquid glass | Controls, nav, cards on rich backgrounds | `backdrop-filter: blur() saturate()`, subtle border highlights, SVG `feDisplacementMap` refraction; provide solid fallback when unsupported; ensure text contrast |

## Rules
- Effects serve the message. If you cannot say why an effect fits the brand, do not use it.
- Content must be readable and navigable with the effect off.
- Test on a low-end device profile (CPU 4x slowdown in DevTools).
- Prefer libraries with real maintenance: GSAP, Lenis (smooth scroll, optional), Motion, OGL, three.js. Verify the current API in docs before use.
- No autoplaying sound. No flashing above 3 flashes per second (WCAG 2.3.1).
