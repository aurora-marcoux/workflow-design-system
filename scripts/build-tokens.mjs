import { writeFileSync } from 'node:fs'

/**
 * Values read from the Workflow Design System Figma file.
 * brand collection: primitives (one mode). alias + mapped collections: one mode per brand.
 * Regenerate with `npm run tokens` after a Figma export update.
 */

const PRIMITIVES = `
acme/green/100=#e7f0ee
acme/green/200=#c3dbd5
acme/green/300=#93beb3
acme/green/400=#579989
acme/green/500=#0f6e56
acme/green/600=#0d614c
acme/green/700=#0c5643
acme/green/800=#094536
acme/green/900=#073529
acme/orange/100=#f8f1e8
acme/orange/200=#eedcc5
acme/orange/300=#e0c197
acme/orange/400=#cf9e5d
acme/orange/500=#ba7517
acme/orange/600=#a46714
acme/orange/700=#915b12
acme/orange/800=#754a0e
acme/orange/900=#59380b
am/blue/100=#e5eff5
am/blue/200=#bfd8e5
am/blue/300=#8cb8d1
am/blue/400=#4d91b7
am/blue/500=#006298
am/blue/600=#005686
am/blue/700=#004c77
am/blue/800=#003e60
am/blue/900=#002f49
am/orange/100=#fef4ea
am/orange/200=#fde2cb
am/orange/300=#fbcca1
am/orange/400=#f9af6d
am/orange/500=#f68d2e
am/orange/600=#d87c28
am/orange/700=#c06e24
am/orange/800=#9b591d
am/orange/900=#764416
astros/navy/100=#e5eaef
astros/navy/200=#bfcad8
astros/navy/300=#8ca0b8
astros/navy/400=#4d6c91
astros/navy/500=#002d62
astros/navy/600=#002856
astros/navy/700=#00234c
astros/navy/800=#001c3e
astros/navy/900=#00162f
astros/orange/100=#fdf0e9
astros/orange/200=#fadbc7
astros/orange/300=#f6be9a
astros/orange/400=#f19962
astros/orange/500=#eb6e1f
astros/orange/600=#cf611b
astros/orange/700=#b75618
astros/orange/800=#944514
astros/orange/900=#71350f
cinch/blue/100=#e4eeff
cinch/blue/200=#cedffb
cinch/blue/300=#94b9f6
cinch/blue/400=#6ba0f7
cinch/blue/500=#0c60ed
cinch/blue/600=#024bc6
cinch/blue/700=#003ea6
cinch/blue/800=#002f7d
cinch/blue/900=#00225a
cinch/green/100=#e5ffeb
cinch/green/200=#afffc1
cinch/green/300=#73ff83
cinch/green/400=#1fc345
cinch/green/500=#058623
cinch/green/600=#02701b
cinch/green/700=#025e17
cinch/green/800=#014b12
cinch/green/900=#01340d
color/black=#000000
color/blue/100=#def5ff
color/blue/200=#a9e6ff
color/blue/300=#6fd6ff
color/blue/400=#29c2ff
color/blue/500=#05a6e6
color/blue/600=#0493cb
color/blue/700=#0281b3
color/blue/800=#016891
color/blue/900=#01506f
color/gray/100=#f5f5f5
color/gray/200=#e6e6e6
color/gray/300=#cccccc
color/gray/400=#b2b2b2
color/gray/500=#999999
color/gray/600=#808080
color/gray/700=#666666
color/gray/800=#4c4c4c
color/gray/900=#333333
color/green/100=#ebfbee
color/green/200=#c6d9ca
color/green/300=#94bb9e
color/green/400=#6ba579
color/green/500=#4a985c
color/green/600=#319248
color/green/700=#20943b
color/green/800=#169e36
color/green/900=#087822
color/orange/100=#fff9f0
color/orange/200=#e2d6c3
color/orange/300=#ceb68f
color/orange/400=#c29e63
color/orange/500=#be8e40
color/orange/600=#c18524
color/orange/700=#cc8410
color/orange/800=#e08c04
color/orange/900=#fb9b00
color/red/100=#fdecec
color/red/200=#e0c9c9
color/red/300=#c99c9c
color/red/400=#ba7676
color/red/500=#b25858
color/red/600=#b44343
color/red/700=#bc3636
color/red/800=#cd3030
color/red/900=#cc0000
color/white=#ffffff
color/yellow/100=#fdf7ea
color/yellow/200=#feedc5
color/yellow/300=#fedc8b
color/yellow/400=#fdca51
color/yellow/500=#fcb817
color/yellow/600=#dea011
color/yellow/700=#bf890c
color/yellow/800=#a07206
color/yellow/900=#825a00
costco/blue/100=#e5edf9
costco/blue/200=#c5d9f2
costco/blue/300=#92bbe7
costco/blue/400=#5899d8
costco/blue/500=#337bc4
costco/blue/600=#2360a5
costco/blue/700=#1e4d86
costco/blue/800=#1c4370
costco/blue/900=#1d3a5d
costco/red/100=#fce9e7
costco/red/200=#f8d6d3
costco/red/300=#f3b2ae
costco/red/400=#ec8580
costco/red/500=#e05653
costco/red/600=#cf4044
costco/red/700=#ab252c
costco/red/800=#8f222b
costco/red/900=#7b202b
crane/blue/100=#e7eaf1
crane/blue/200=#c4cadd
crane/blue/300=#95a0c1
crane/blue/400=#5a6c9f
crane/blue/500=#132d76
crane/blue/600=#112868
crane/blue/700=#0f235c
crane/blue/800=#0c1c4a
crane/blue/900=#091639
crane/green/100=#e6f2ec
crane/green/200=#bfdfcf
crane/green/300=#8dc6a8
crane/green/400=#4da678
crane/green/500=#01803e
crane/green/600=#017137
crane/green/700=#016430
crane/green/800=#015127
crane/green/900=#003d1e
daikin/black/100=#ffffff
daikin/black/200=#f5f5f5
daikin/black/300=#e6e6e6
daikin/black/400=#cccccc
daikin/black/500=#999999
daikin/black/600=#666666
daikin/black/700=#4c4c4c
daikin/black/800=#262626
daikin/black/900=#000000
daikin/blue/100=#e5f6fd
daikin/blue/200=#bde9fa
daikin/blue/300=#7ed0f4
daikin/blue/400=#40b8ed
daikin/blue/500=#0097e0
daikin/blue/600=#0087c8
daikin/blue/700=#0065a3
daikin/blue/800=#004e82
daikin/blue/900=#00365f
fidelity/black/100=#ffffff
fidelity/black/200=#f5f5f5
fidelity/black/300=#e6e6e6
fidelity/black/400=#cccccc
fidelity/black/500=#999999
fidelity/black/600=#666666
fidelity/black/700=#4c4c4c
fidelity/black/800=#262626
fidelity/black/900=#000000
fidelity/purple/100=#f0eaf2
fidelity/purple/200=#e1d4e5
fidelity/purple/300=#c8b3ce
fidelity/purple/400=#a784b0
fidelity/purple/500=#614568
fidelity/purple/600=#4c3b50
fidelity/purple/700=#402f43
fidelity/purple/800=#362938
fidelity/purple/900=#2c222e
hs/blue/100=#f8f9ff
hs/blue/200=#dee9fc
hs/blue/300=#d9e3f6
hs/blue/400=#a4bbe8
hs/blue/500=#5f7aad
hs/blue/600=#303a48
hs/blue/700=#212b39
hs/blue/800=#121c2a
hs/blue/900=#050f1c
hs/green/100=#ecfdf5
hs/green/200=#d1fae5
hs/green/300=#a7f3d0
hs/green/400=#36cd96
hs/green/500=#10b981
hs/green/600=#059669
hs/green/700=#047857
hs/green/800=#064e3b
hs/green/900=#064031
landrys/blue/100=#daedfe
landrys/blue/200=#acddfd
landrys/blue/300=#63c3fb
landrys/blue/400=#11a5f6
landrys/blue/500=#0b7dbb
landrys/blue/600=#02629d
landrys/blue/700=#034e80
landrys/blue/800=#06436a
landrys/blue/900=#0a3858
landrys/red/100=#fcdddf
landrys/red/200=#fac2c6
landrys/red/300=#f6979f
landrys/red/400=#ed5b68
landrys/red/500=#ce202f
landrys/red/600=#95242e
landrys/red/700=#861f28
landrys/red/800=#6f1c23
landrys/red/900=#5c1d23
motili/blue/100=#e8f5fa
motili/blue/200=#d5eff9
motili/blue/300=#abe0f4
motili/blue/400=#81d0ee
motili/blue/500=#57c0e8
motili/blue/600=#419fc4
motili/blue/700=#2c7ea0
motili/blue/800=#165e7d
motili/blue/900=#003d59
motili/navy/100=#e3eaf8
motili/navy/200=#c5c7cc
motili/navy/300=#9398a1
motili/navy/400=#69707e
motili/navy/500=#465064
motili/navy/600=#2d3951
motili/navy/700=#1a2a46
motili/navy/800=#102243
motili/navy/900=#0e2248
old-republic/blue/100=#dfecff
old-republic/blue/200=#7eb4ff
old-republic/blue/300=#2586ff
old-republic/blue/400=#0051bf
old-republic/blue/500=#003087
old-republic/blue/600=#002787
old-republic/blue/700=#002087
old-republic/blue/800=#001a7a
old-republic/blue/900=#00165f
old-republic/gold/100=#f4f0dd
old-republic/gold/200=#e9e1bd
old-republic/gold/300=#ddcd97
old-republic/gold/400=#d5c184
old-republic/gold/500=#c7ab5f
old-republic/gold/600=#b8903e
old-republic/gold/700=#926e34
old-republic/gold/800=#7a5b32
old-republic/gold/900=#6a4e2f
`.trim()

const STEPS = [100, 200, 300, 400, 500, 600, 700, 800, 900]

const brands = [
  { id: 'greentech', label: 'GreenTech', primary: 'motili/blue', secondary: 'motili/navy' },
  { id: 'cinch', label: 'Cinch', primary: 'cinch/blue', secondary: 'cinch/green' },
  { id: 'daikin', label: 'Daikin', primary: 'daikin/blue', secondary: 'daikin/black' },
  { id: 'costco', label: 'Costco', primary: 'costco/blue', secondary: 'costco/red' },
  { id: 'homesolutions', label: 'Home Solutions', primary: 'hs/green', secondary: 'hs/blue' },
  { id: 'am', label: 'AM Conservation', primary: 'am/orange', secondary: 'am/blue' },
  { id: 'fidelity', label: 'Fidelity', primary: 'fidelity/purple', secondary: 'fidelity/black' },
  { id: 'acme', label: 'Acme', primary: 'acme/green', secondary: 'acme/orange' },
  { id: 'old-republic', label: 'Old Republic', primary: 'old-republic/blue', secondary: 'old-republic/gold' },
  {
    id: 'landrys',
    label: 'Landrys',
    primary: 'landrys/blue',
    secondary: 'landrys/red',
    primaryOverrides: { 700: 'daikin/blue/700', 800: 'daikin/blue/800' },
  },
  { id: 'crane', label: 'Crane', primary: 'crane/green', secondary: 'crane/blue' },
  { id: 'astros', label: 'Astros', primary: 'astros/navy', secondary: 'astros/orange' },
]

function scale(group, prefix, overrides = {}) {
  const out = {}
  for (const step of STEPS) {
    out[`${group}/${step}`] = overrides[step] ?? `${prefix}/${step}`
  }
  return out
}

function sharedAlias() {
  return {
    ...scale('error', 'color/red'),
    ...scale('info', 'color/blue'),
    ...scale('neutral', 'color/gray'),
    'neutral/black': 'color/black',
    'neutral/white': 'color/white',
    ...scale('success', 'color/green'),
    ...scale('warning', 'color/orange'),
  }
}

function brandAlias(brand) {
  return {
    ...scale('primary', brand.primary, brand.primaryOverrides ?? {}),
    ...scale('secondary', brand.secondary),
  }
}

function mappedFor(overrides) {
  return {
    'border/disabled': 'neutral/500',
    'border/error': 'error/900',
    'border/info': 'info/500',
    'border/primary': 'neutral/400',
    'border/success': 'success/800',
    'border/warning': 'warning/800',
    'icons/disabled': 'neutral/500',
    'icons/error': 'error/900',
    'icons/information': 'info/500',
    'icons/success': 'success/800',
    'icons/warning': 'warning/800',
    'surface/disabled': 'neutral/200',
    'surface/hover': '#ffffff',
    'surface/page': 'neutral/white',
    'surface/primary': 'neutral/white',
    'text/body-primary': 'neutral/900',
    'text/body-secondary': 'neutral/600',
    'text/disabled': 'neutral/500',
    'text/error': 'color/red/900',
    'text/success': 'success/900',
    'text/warning': 'warning/800',
    ...overrides,
  }
}

const mapped = {
  greentech: mappedFor({
    'border/action': 'primary/500',
    'border/focus': 'primary/600',
    'border/hover': 'primary/700',
    'icons/primary': 'primary/500',
    'surface/current': 'info/500',
    'surface/page': 'neutral/100',
    'surface/secondary': 'motili/blue/300',
    'text/action': 'primary/500',
    'text/action-hover': 'primary/300',
    'text/error': 'error/900',
    'text/headings': 'neutral/900',
  }),
  cinch: mappedFor({
    'border/action': 'cinch/blue/500',
    'border/focus': 'cinch/blue/500',
    'border/hover': 'cinch/blue/400',
    'icons/primary': 'cinch/blue/500',
    'surface/current': 'cinch/blue/500',
    'surface/hover': 'cinch/blue/200',
    'surface/secondary': 'cinch/blue/300',
    'text/action': 'cinch/blue/500',
    'text/action-hover': 'cinch/blue/300',
    'text/headings': 'cinch/green/500',
  }),
  daikin: mappedFor({
    'border/action': 'daikin/blue/500',
    'border/focus': 'daikin/blue/500',
    'border/hover': 'daikin/blue/600',
    'icons/primary': 'daikin/blue/500',
    'surface/current': 'daikin/blue/500',
    'surface/secondary': 'daikin/blue/300',
    'text/action': 'daikin/blue/500',
    'text/action-hover': 'daikin/blue/600',
    'text/headings': 'daikin/blue/500',
  }),
  costco: mappedFor({
    'border/action': 'costco/blue/600',
    'border/focus': 'costco/blue/600',
    'border/hover': 'costco/blue/700',
    'icons/primary': 'costco/blue/600',
    'surface/current': 'costco/blue/600',
    'surface/secondary': 'costco/blue/300',
    'text/action': 'costco/red/600',
    'text/action-hover': 'costco/red/300',
    'text/headings': 'costco/blue/600',
  }),
  homesolutions: mappedFor({
    'border/action': 'hs/green/500',
    'border/focus': 'hs/green/500',
    'border/hover': 'hs/green/300',
    'icons/primary': 'hs/green/500',
    'surface/current': 'hs/green/800',
    'surface/disabled': 'hs/blue/200',
    'surface/page': 'hs/blue/100',
    'surface/secondary': 'hs/green/600',
    'text/action': 'hs/green/600',
    'text/action-hover': 'hs/green/300',
    'text/body-secondary': 'neutral/800',
    'text/headings': 'hs/green/800',
  }),
  am: mappedFor({
    'border/action': 'am/orange/500',
    'border/focus': 'am/orange/600',
    'border/hover': 'am/orange/700',
    'icons/primary': 'am/orange/500',
    'surface/current': 'am/orange/500',
    'surface/secondary': 'am/orange/300',
    'text/action': 'am/orange/500',
    'text/action-hover': 'am/orange/300',
    'text/headings': 'am/orange/500',
  }),
  fidelity: mappedFor({
    'border/action': 'fidelity/purple/500',
    'border/focus': 'fidelity/purple/500',
    'border/hover': 'fidelity/purple/300',
    'icons/primary': 'fidelity/purple/500',
    'surface/current': 'fidelity/purple/500',
    'surface/secondary': 'fidelity/purple/300',
    'text/action': 'fidelity/purple/500',
    'text/action-hover': 'fidelity/purple/300',
    'text/headings': 'fidelity/purple/500',
  }),
  acme: mappedFor({
    'border/action': 'acme/green/500',
    'border/focus': 'acme/green/500',
    'border/hover': 'acme/green/300',
    'icons/primary': 'acme/green/500',
    'surface/current': 'acme/green/600',
    'surface/secondary': 'acme/green/300',
    'text/action': 'acme/green/600',
    'text/action-hover': 'acme/green/300',
    'text/headings': 'acme/green/600',
  }),
  'old-republic': mappedFor({
    'border/action': 'old-republic/blue/500',
    'border/focus': 'old-republic/blue/500',
    'border/hover': 'old-republic/blue/300',
    'icons/primary': 'old-republic/blue/500',
    'surface/current': 'old-republic/blue/500',
    'surface/secondary': 'old-republic/blue/300',
    'text/action': 'old-republic/blue/500',
    'text/action-hover': 'old-republic/blue/300',
    'text/headings': 'old-republic/blue/500',
  }),
  landrys: mappedFor({
    'border/action': 'landrys/blue/500',
    'border/focus': 'landrys/blue/500',
    'border/hover': 'landrys/blue/300',
    'icons/primary': 'landrys/blue/500',
    'surface/current': 'landrys/blue/500',
    'surface/secondary': 'landrys/blue/300',
    'text/action': 'landrys/blue/500',
    'text/action-hover': 'landrys/blue/300',
    'text/headings': 'landrys/blue/500',
  }),
  crane: mappedFor({
    'border/action': 'crane/green/500',
    'border/focus': 'crane/green/500',
    'border/hover': 'crane/green/300',
    'icons/primary': 'crane/green/500',
    'surface/current': 'crane/green/500',
    'surface/secondary': 'crane/green/300',
    'text/action': 'crane/green/500',
    'text/action-hover': 'crane/green/300',
    'text/headings': 'crane/green/500',
  }),
  astros: mappedFor({
    'border/action': 'astros/navy/500',
    'border/focus': 'astros/navy/500',
    'border/hover': 'astros/navy/300',
    'icons/primary': 'astros/navy/500',
    'surface/current': 'astros/navy/500',
    'surface/secondary': 'astros/navy/300',
    'text/action': 'astros/navy/500',
    'text/action-hover': 'astros/navy/300',
    'text/headings': 'astros/navy/500',
  }),
}

const aliasNames = new Set([
  ...Object.keys(sharedAlias()),
  ...Object.keys(brandAlias(brands[0])),
])
const mappedNames = new Set(Object.keys(mapped.greentech))

const primitives = Object.fromEntries(
  PRIMITIVES.split('\n').map((line) => {
    const [name, hex] = line.split('=')
    return [name, hex]
  }),
)

function primitiveVar(name) {
  return `--p-${name.replaceAll('/', '-')}`
}

function semanticVar(name) {
  return `--color-${name.replaceAll('/', '-')}`
}

function cssRef(target) {
  if (target.startsWith('#')) return target
  if (aliasNames.has(target) || mappedNames.has(target)) return `var(${semanticVar(target)})`
  if (!primitives[target]) throw new Error(`Unknown primitive target: ${target}`)
  return `var(${primitiveVar(target)})`
}

function declarations(record) {
  return Object.entries(record)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, target]) => `  ${semanticVar(name)}: ${cssRef(target)};`)
    .join('\n')
}

const primitiveCss = Object.entries(primitives)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([name, hex]) => `  ${primitiveVar(name)}: ${hex};`)
  .join('\n')

const foundation = `
  --font-family-body: "Inter", sans-serif;
  --font-family-heading: "Inter", sans-serif;
  --font-family-button: "Inter", sans-serif;
  --font-weight-regular: 400;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --letter-spacing-body: -0.015em;
  --letter-spacing-heading: -0.02em;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-pill: 999px;
  --space-4: 4px;
  --space-8: 8px;
  --space-12: 12px;
  --space-16: 16px;
  --space-20: 20px;
  --space-24: 24px;
  --space-32: 32px;
  --space-40: 40px;
  --space-48: 48px;
  --space-56: 56px;
  --space-64: 64px;
  --space-72: 72px;
  --space-80: 80px;
  --space-100: 100px;
  --font-size-body-sm: 12px;
  --line-height-body-sm: 16px;
  --font-size-body-md: 14px;
  --line-height-body-md: 20px;
  --font-size-body-lg: 16px;
  --line-height-body-lg: 24px;
  --font-size-button-sm: 14px;
  --line-height-button-sm: 20px;
  --font-size-button-md: 16px;
  --line-height-button-md: 24px;
  --font-size-button-lg: 20px;
  --line-height-button-lg: 28px;
  --font-size-heading-h6: 20px;
  --line-height-heading-h6: 24px;
  --font-size-heading-h5: 24px;
  --line-height-heading-h5: 28px;
  --font-size-heading-h4: 32px;
  --line-height-heading-h4: 40px;
  --font-size-heading-h3: 40px;
  --line-height-heading-h3: 48px;
  --font-size-heading-h2: 48px;
  --line-height-heading-h2: 56px;
  --font-size-heading-h1: 60px;
  --line-height-heading-h1: 72px;
  --shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
`.trim()

const brandBlocks = brands
  .map((brand) => {
    const body = `${declarations(brandAlias(brand))}\n${declarations(mapped[brand.id])}`
    return `[data-brand="${brand.id}"] {\n${body}\n}`
  })
  .join('\n\n')

const greentech = brands[0]
const css = `/* Generated by scripts/build-tokens.mjs from Workflow Design System Figma variables. */
:root {
${primitiveCss}

  ${foundation}

${declarations(sharedAlias())}
${declarations(brandAlias(greentech))}
${declarations(mapped.greentech)}
}

${brandBlocks}
`

const checks = [
  ['--p-daikin-blue-500: #0097e0', css],
  ['[data-brand="landrys"]', css],
  ['--color-primary-700: var(--p-daikin-blue-700)', css.slice(css.indexOf('[data-brand="landrys"]'))],
  ['--color-text-action: var(--p-costco-red-600)', css.slice(css.indexOf('[data-brand="costco"]'))],
  ['--color-surface-page: var(--p-hs-blue-100)', css.slice(css.indexOf('[data-brand="homesolutions"]'))],
  ['--color-text-headings: var(--p-cinch-green-500)', css.slice(css.indexOf('[data-brand="cinch"]'))],
  ['--color-surface-secondary: var(--p-motili-blue-300)', css.slice(css.indexOf('[data-brand="greentech"]'))],
]

for (const [needle, haystack] of checks) {
  if (!haystack.includes(needle)) {
    throw new Error(`Token check failed: ${needle}`)
  }
}

writeFileSync(new URL('../src/styles/tokens.css', import.meta.url), css)

const modes = `/* Generated by scripts/build-tokens.mjs. */
export const brands = ${JSON.stringify(
  brands.map(({ id, label }) => ({ id, label })),
  null,
  2,
)} as const

export type BrandId = (typeof brands)[number]['id']

export const defaultBrand: BrandId = 'greentech'
`
writeFileSync(new URL('../src/modes.ts', import.meta.url), modes)
console.log(`Wrote tokens for ${brands.length} brands and ${Object.keys(primitives).length} primitives.`)
