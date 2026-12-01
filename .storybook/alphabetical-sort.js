// The sidebar index is ordered by this preset. Preview parameters do not reach it.
export function storySorts(existing = []) {
  return [...existing, { method: 'alphabetical' }]
}
