# Workflow Design System

Vue components and Storybook for the Workflow Design System. Each brand mode has its own color, type, spacing, radius, and shadow tokens.

Storybook does this with a toolbar dropdown. No Storybook fork is required. The toolbar sets `data-brand` on the canvas, and CSS variables for that brand take over. Components reference semantic tokens such as `--color-primary-500` and `--color-text-action`, so they restyle when the mode changes.

## Brands

GreenTech (default), Cinch, Daikin, Costco, Home Solutions, AM Conservation, Fidelity, Acme, Old Republic, Landrys, Crane, and Astros.

Landrys primary 700 and 800 point at Daikin blue. The toolbar label for that brand is Landrys, and Old Republic is labeled Old Republic.

## Run

```sh
npm install
npm run storybook
```

Storybook serves the catalog. `npm run build` writes that same catalog into `dist`. `npm run dev` serves a small page with the same brand switch, useful for checking a component outside Storybook.

`npm run tokens` regenerates `src/styles/tokens.css` and `src/modes.ts` from `scripts/build-tokens.mjs`.

## What's implemented

- Primitive, alias, and mapped color tokens for every brand
- Type ramp, spacing, radius, and shadows
- Button, with size, variant, icon, and state
- Card, with a title that opens and closes its content while keeping the content's width, and a slot for anything inside
- Checkbox, in a default box and a larger mobile target, with checked, disabled, focus, and an optional label
- Checkbox group, a label with a list of checkboxes under it
- Drawer, rising from the bottom on mobile and entering from the right on desktop
- Dropdown, with a label, open menu, selected value, and disabled state
- Header, a bar with the brand logo. Web is taller with wider padding. Tablet and mobile are shorter.
- Label, with the required asterisk and optional support text
- Label display, a label above a plain-text value
- Logo, which follows the active brand. Every brand mode has artwork.
- Modal, with a title, description, close button, and two actions on the right
- Quantity stepper, minus and plus around a count. Minus rests at zero. Disabled blocks both.
- Radio, in a default circle and a larger mobile target, with selected, disabled, focus, and an optional label
- Radio group, a label with a list of radio buttons under it
- Search, a field with a button that submits the text
- Section button, a choice with an optional image slot and supporting text
- Tabs, a rail of labels. One is selected. The count chooses how many tabs are in the rail.
- Toast, a success, error, or info message with an icon and a colored border.
- Toggle, a switch with the label on the right. The label can be hidden. Clicking turns it on or off.
- Text field, including the labeled field, focus, error, disabled, type-ahead, confirmed, phone number, and a symbol on the leading or trailing side

## Code Connect

Templates live next to the components: `Button.figma.ts`, `Card.figma.ts`, `Checkbox.figma.ts`, `CheckboxGroup.figma.ts`, `Drawer.figma.ts`, `Header.figma.ts`, `Label.figma.ts`, `LabelDisplay.figma.ts`, `Modal.figma.ts`, `QuantityStepper.figma.ts`, `Radio.figma.ts`, `RadioGroup.figma.ts`, `SectionButton.figma.ts`, `Tabs.figma.ts`, `Toast.figma.ts`, `Toggle.figma.ts`, `SymbolTextField.figma.ts`, `SymbolField.figma.ts`, `TextField.figma.ts`, `TextFieldPhone.figma.ts`, and `Logo.figma.ts`. They map the catalog props back out when a component is published to a team library on a plan that includes Code Connect.
