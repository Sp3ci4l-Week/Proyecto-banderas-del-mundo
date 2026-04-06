export function formatNumber(num) {
  if (!num) return '—'
  return new Intl.NumberFormat('es-ES').format(num)
}

export function getLanguages(languages) {
  if (!languages) return '—'
  return Object.values(languages).join(', ')
}

export function getCapital(capital) {
  if (!capital || capital.length === 0) return '—'
  return capital.join(', ')
}

export function getCurrencies(currencies) {
  if (!currencies) return '—'
  return Object.values(currencies)
    .map(c => `${c.name} (${c.symbol || '?'})`)
    .join(', ')
}
