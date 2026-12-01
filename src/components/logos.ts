import acme from '../assets/logos/acme.svg'
import am from '../assets/logos/am.svg'
import astros from '../assets/logos/astros.png'
import cinch from '../assets/logos/cinch.svg'
import costco from '../assets/logos/costco.svg'
import crane from '../assets/logos/crane.png'
import daikinMark from '../assets/logos/daikin/g53028.svg'
import daikinMarkDetail from '../assets/logos/daikin/g53032.svg'
import daikinA from '../assets/logos/daikin/g53036.svg'
import daikinD from '../assets/logos/daikin/g53040.svg'
import daikinI from '../assets/logos/daikin/g53044.svg'
import daikinK from '../assets/logos/daikin/g53048.svg'
import daikinLetter from '../assets/logos/daikin/g53052.svg'
import daikinN from '../assets/logos/daikin/g53056.svg'
import fidelity from '../assets/logos/fidelity.svg'
import greentechMark from '../assets/logos/greentech/mark.svg'
import greentechName from '../assets/logos/greentech/name.svg'
import greentechLine from '../assets/logos/greentech/line.svg'
import greentechRenewables from '../assets/logos/greentech/renewables.svg'
import homeWordmark from '../assets/logos/homesolutions/wordmark.svg'
import homeTag from '../assets/logos/homesolutions/tag.svg'
import homeMark from '../assets/logos/homesolutions/g53028.svg'
import homeMarkDetail from '../assets/logos/homesolutions/g53032.svg'
import homeA from '../assets/logos/homesolutions/g53036.svg'
import homeD from '../assets/logos/homesolutions/g53040.svg'
import homeI from '../assets/logos/homesolutions/g53044.svg'
import homeK from '../assets/logos/homesolutions/g53048.svg'
import homeLetter from '../assets/logos/homesolutions/g53052.svg'
import homeN from '../assets/logos/homesolutions/g53056.svg'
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

export type LogoPart = {
  src: string
  left: string
  top: string
  flip?: boolean
}

export type LogoParts = {
  kind: 'parts'
  width: number
  height: number
  label: string
  parts: LogoPart[]
}

export type LogoAsset = LogoImage | LogoParts

const daikin: LogoParts = {
  kind: 'parts',
  width: 226.153839,
  height: 48,
  label: 'Daikin',
  parts: [
    { src: daikinMark, left: '0%', top: '2.04%', flip: true },
    { src: daikinMarkDetail, left: '0%', top: '2.04%', flip: true },
    { src: daikinLetter, left: '19.66%', top: '23.08%', flip: true },
    { src: daikinD, left: '34.85%', top: '23.07%', flip: true },
    { src: daikinA, left: '51.26%', top: '23.07%', flip: true },
    { src: daikinK, left: '58.92%', top: '23.07%', flip: true },
    { src: daikinI, left: '75.1%', top: '23.07%', flip: true },
    { src: daikinN, left: '82.91%', top: '23.07%', flip: true },
  ],
}

const greentech: LogoParts = {
  kind: 'parts',
  width: 77.419357,
  height: 48,
  label: 'GreenTech',
  parts: [
    { src: greentechMark, left: '16.94%', top: '0%' },
    { src: greentechName, left: '0%', top: '75.94%' },
    { src: greentechLine, left: '5.65%', top: '92.47%' },
    { src: greentechRenewables, left: '0%', top: '95.63%' },
  ],
}

const homesolutions: LogoParts = {
  kind: 'parts',
  width: 274,
  height: 48,
  label: 'Home Solutions',
  parts: [
    { src: homeWordmark, left: '0%', top: '0%' },
    { src: homeTag, left: '33.82%', top: '87.08%' },
    { src: homeMark, left: '22%', top: '86.2%' },
    { src: homeMarkDetail, left: '22%', top: '86.2%' },
    { src: homeLetter, left: '24.18%', top: '89.08%' },
    { src: homeD, left: '25.87%', top: '89.08%' },
    { src: homeA, left: '27.69%', top: '89.08%' },
    { src: homeK, left: '28.54%', top: '89.08%' },
    { src: homeI, left: '30.34%', top: '89.08%' },
    { src: homeN, left: '31.21%', top: '89.08%' },
  ],
}

export const logos: Partial<Record<LogoBrand, LogoAsset>> = {
  acme: { kind: 'image', src: acme, width: 150, height: 48, label: 'Acme' },
  am: { kind: 'image', src: am, width: 350, height: 26, label: 'AM Conservation' },
  astros: { kind: 'image', src: astros, width: 48, height: 48, label: 'Astros' },
  cinch: { kind: 'image', src: cinch, width: 133, height: 48, label: 'Cinch' },
  costco: { kind: 'image', src: costco, width: 173.452, height: 48, label: 'Costco' },
  crane: { kind: 'image', src: crane, width: 183.206, height: 48, label: 'Crane' },
  daikin,
  fidelity: { kind: 'image', src: fidelity, width: 107.675, height: 40.4886, label: 'Fidelity' },
  greentech,
  homesolutions,
  landrys: { kind: 'image', src: landrys, width: 97.5, height: 39, label: 'Landrys' },
  'old-republic': {
    kind: 'image',
    src: oldRepublic,
    width: 333.907,
    height: 47.3775,
    label: 'Old Republic',
  },
  '3e': { kind: 'image', src: threeE, width: 38, height: 48, label: '3E' },
}
