import type { InjectionKey, Ref } from 'vue'
import type { BrandId } from './modes'

/** The brand selected in the toolbar or the page brand menu. */
export const activeBrandKey: InjectionKey<Readonly<Ref<BrandId>>> = Symbol('activeBrand')
