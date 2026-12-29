# Design system

## Identity

The slanted JC and blue period repeat the angle of the brush stroke behind Jossy’s photograph. The portrait can switch between the photograph and a 3D bust carved out of signal lines (`src/sculpture.js`), which turns towards the cursor. The bust is an abstract figure, not a likeness. The two swap every six seconds until the visitor uses the button. The photograph is black and white in both themes. Keep the original photo and clip path together. A different portrait will need a different outline.

## Tokens

| Role | Day | Night |
| --- | --- | --- |
| Page | #f8f8f5 | #151617 |
| Panel | #efefeb | #202225 |
| Heading | #151618 | #f5f4ee |
| Body | #53565d | #b8bbc4 |
| Text accent | #2349e0 | #95acff |
| Action with white text | #244cfa | #244cfa |

Use the CSS properties in `src/base.css`. The system theme applies until a visitor chooses a theme. Each simulation has its own fixed foreground and background pair.

- Manrope carries headings, navigation and body copy. Newsreader sets short editorial statements. Both variable fonts are local and have licenses in the assets directory.
- Use 4px increments for small gaps, fluid page gutters and 56–108px between major groups. Limit the main column to 1216px and long prose to roughly 56 characters per line.
- Alternate project artwork and copy on wide screens. At 740px and below, artwork leads each project, the portrait sits above the introduction, and the menu collapses.
- Use a filled action for the primary destination, a quiet outline for résumé preview and text links elsewhere. Use native disclosures for expandable details. Preserve keyboard focus outlines and 44px minimum control heights.
- The ink wipe, line drawing and title reveal run once. Product motion loops while a demo is on screen. Use short feedback transitions and the shared easing curve. System reduced motion disables decorative animation, smooth scrolling and pointer depth.
- The copy control provides status text and a selection fallback. Contact uses email without a form backend.
