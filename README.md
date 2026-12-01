# Workflow Design System

Vue components and Storybook for the Workflow Design System. Color, type, spacing, radius, and shadow tokens come from the Figma variable collections. Brand modes come from the `alias` and `mapped` collections, which each have one mode per brand.

Storybook does this with a toolbar dropdown. No Storybook fork is required. The toolbar sets `data-brand` on the canvas, and CSS variables for that brand take over. Components reference semantic tokens such as `--color-primary-500` and `--color-text-action`, so they restyle when the mode changes.

## Brands

GreenTech (default), Cinch, Daikin, Costco, Home Solutions, AM Conservation, Fidelity, Acme, Old Republic, Landrys, Crane, and Astros.

Landrys primary 700 and 800 point at Daikin blue, matching the Figma alias collection. The Figma mode name `Old Republlic` is spelled that way in the file; the toolbar label is Old Republic.

## Run

```sh
npm install
npm run storybook
```

Storybook serves the catalog. `npm run dev` serves a small page with the same brand switch, useful for checking a component outside Storybook.

`npm run tokens` regenerates `src/styles/tokens.css` and `src/modes.ts` from `scripts/build-tokens.mjs`.

## What's implemented

- Primitive, alias, and mapped color tokens for every brand
- Type ramp, spacing, radius, and shadows
- Button, with the Figma size, variant, icon, and state axes
- Label display, with the required asterisk and optional support text
- Text field, including the labeled field, focus, error, disabled, type-ahead, confirmed, and search states

The Figma file also has overlays and navigation that are not components here yet.

## Figma

Code Connect templates live next to the components: `Button.figma.ts`, `LabelDisplay.figma.ts`, and `TextField.figma.ts`. Publishing a mapping needs the component published to a team library and a plan that includes Code Connect.
