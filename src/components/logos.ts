import acme from '../assets/logos/acme.svg'
import am from '../assets/logos/am.svg'
import cinch from '../assets/logos/cinch.svg'
import daikinMark from '../assets/logos/daikin/g53028.svg'
import daikinMarkDetail from '../assets/logos/daikin/g53032.svg'
import daikinA from '../assets/logos/daikin/g53036.svg'
import daikinD from '../assets/logos/daikin/g53040.svg'
import daikinI from '../assets/logos/daikin/g53044.svg'
import daikinK from '../assets/logos/daikin/g53048.svg'
import daikinLetter from '../assets/logos/daikin/g53052.svg'
import daikinN from '../assets/logos/daikin/g53056.svg'
import fidelity from '../assets/logos/fidelity.svg'
import landrys from '../assets/logos/landrys.svg'
import oldRepublic from '../assets/logos/old-republic.svg'
import threeE from '../assets/logos/3e.svg'
import type { BrandId } from '../modes'

export type LogoBrand = BrandId | '3e'

export type LogoImage = {
  kind: 'image'
  src: string
  width: number
  height: number
  label: string
}

export type LogoParts = {
  kind: 'parts'
  width: number
  height: number
  label: string
  parts: { src: string; left: string; top: string }[]
}

export type LogoAsset = LogoImage | LogoParts

const daikin: LogoParts = {
  kind: 'parts',
  width: 245,
  height: 52,
  label: 'Daikin',
  parts: [
    { src: daikinMark, left: '0%', top: '2.04%' },
    { src: daikinMarkDetail, left: '0%', top: '2.04%' },
    { src: daikinLetter, left: '19.66%', top: '23.08%' },
    { src: daikinD, left: '34.85%', top: '23.07%' },
    { src: daikinA, left: '51.26%', top: '23.07%' },
    { src: daikinK, left: '58.92%', top: '23.07%' },
    { src: daikinI, left: '75.1%', top: '23.07%' },
    { src: daikinN, left: '82.91%', top: '23.07%' },
  ],
}

export const logos: Partial<Record<LogoBrand, LogoAsset>> = {
  acme: { kind: 'image', src: acme, width: 150, height: 48, label: 'Acme' },
  am: { kind: 'image', src: am, width: 350, height: 26, label: 'AM Conservation' },
  cinch: { kind: 'image', src: cinch, width: 133, height: 48, label: 'Cinch' },
  daikin,
  fidelity: { kind: 'image', src: fidelity, width: 107.675, height: 40.4886, label: 'Fidelity' },
  landrys: { kind: 'image', src: landrys, width: 130, height: 52, label: 'Landrys' },
  'old-republic': {
    kind: 'image',
    src: oldRepublic,
    width: 333.907,
    height: 47.3775,
    label: 'Old Republic',
  },
  '3e': { kind: 'image', src: threeE, width: 38, height: 48, label: '3E' },
}
