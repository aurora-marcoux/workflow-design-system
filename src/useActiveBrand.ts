import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import { brands, defaultBrand, type BrandId } from './modes'

const ids = new Set<string>(brands.map((brand) => brand.id))

export function isBrandId(value: string | undefined): value is BrandId {
  return value !== undefined && ids.has(value)
}

function readBrand(target: Element | null): BrandId {
  const value = target instanceof HTMLElement ? target.dataset.brand : undefined
  return isBrandId(value) ? value : defaultBrand
}

/** Brand written on the nearest data-brand element, or on the document. */
export function useActiveBrand(host: Ref<HTMLElement | null>) {
  const brand = ref<BrandId>(
    typeof document === 'undefined' ? defaultBrand : readBrand(document.documentElement),
  )
  let observer: MutationObserver | undefined

  onMounted(() => {
    const read = () => {
      const target = host.value?.closest<HTMLElement>('[data-brand]') ?? document.documentElement
      brand.value = readBrand(target)
    }
    read()
    observer = new MutationObserver(read)
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ['data-brand'],
    })
  })

  onBeforeUnmount(() => observer?.disconnect())

  return brand
}
