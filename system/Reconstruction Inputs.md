# Reconstruction Inputs — what lets me copy a UI *ditto*

**Why my screenshot reconstructions drift:** a screenshot is flattened pixels. From it
I *infer* every measurement, color, font, weight, radius, shadow, and spacing — and
small inference errors compound into "close but off." To rebuild faithfully I need the
*structure and numbers*, not just the picture. Here's what to feed me, best first.

## Ranked by fidelity

1. **The actual front-end source** (best). The component files — HTML/CSS, React/JSX,
   Vue, Svelte, Tailwind classes + `tailwind.config`, CSS/SCSS, design-token files.
   With source I copy 1:1; no guessing. A GitHub link or a zip of the relevant
   components is ideal. (I can pull a repo directly if you connect GitHub.)

2. **A computed-style DOM capture** (best when source isn't available). Run
   **`tools/capture-ui.js`** in the browser console on the real page (instructions in
   the file). It downloads `ui-capture.json` — every visible element's exact geometry,
   computed styles, fonts, the full color list, and asset URLs. See
   **`tools/sample-ui-capture.json`** for the exact shape. This is the single highest-
   leverage artifact: it gives me real px, hex/rgb, font stacks, radii, and shadows so
   I reproduce instead of approximate. Capture the **exact state** you want (dropdown
   open, modal showing) before running it; or capture one component with
   `captureUI(temp1)`.

3. **Design-system / token exports.** Figma "Copy as code" or a tokens JSON, a CSS
   `:root { --var }` sheet, a Storybook, or a brand/style guide. Locks colors, type
   scale, spacing, and components to the source of truth.

4. **The real asset files.** Logos and icons as **SVG** (exact vector — never let me
   trace a PNG), images at full resolution, and the **font files** or their exact names
   + weights. Drop these in `uploads/` or `assets/`.

5. **Screenshots — as reference, not as the spec.** Still useful *on top of* the above:
   they tell me the target visual + the exact state. Highest-res, 1× or note the DPR,
   and one per state (default / hover / open). Alone, they're what produces drift.

## The fastest path for most cases
**`capture-ui.js` JSON + the SVG/PNG assets + one screenshot per state.** That trio
gets me to faithful. If you can share source or connect the repo, even better — then
"ditto" is literal.

## What I hand back
A pixel-faithful reconstruction as clean, directly-editable HTML/JSX using your real
tokens and assets — ready to animate (it becomes a screen in the film) or to hand off.

---
*Files: `tools/capture-ui.js` (the console capture script) · `tools/sample-ui-capture.json`
(sample output). The capture runs entirely in your browser; only the file you choose to
share leaves your machine.*
