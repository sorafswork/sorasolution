# Works Orbit Gallery

## Goal
Update only the Works section with an orbit-inspired glass presentation that responds as visitors scroll, while keeping all seven project details and existing category filters.

## Experience
- Replace the static project grid with a focused orbit gallery: one featured project, supporting projects arranged around it, and smooth transitions as the visitor scrolls.
- Add accessible previous/next arrow controls to move between projects, with the current project clearly indicated.
- Preserve the existing project detail overlay, category filtering, live links, and reduced-motion accessibility.
- Keep the existing SoRa visual language and scope changes to the Works section.

## Technical details
- Implement in `src/components/site/works-showcase.tsx` using the existing Motion and design-token utilities; reuse semantic Button variants for the arrow controls.
- Validate scroll interaction, category filters, project detail opening, and arrow navigation in the live preview.
