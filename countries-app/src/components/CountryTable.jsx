import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { formatNumber, getLanguages, getCapital } from '../utils/format'
import SearchBar from './SearchBar'
import styles from './CountryTable.module.css'

const SORT_NONE = 'none'
const SORT_ASC = 'asc'
const SORT_DESC = 'desc'

function nextSort(current) {
  if (current === SORT_NONE) return SORT_ASC
  if (current === SORT_ASC) return SORT_DESC
  return SORT_NONE
}

function SortIcon({ direction }) {
  if (direction === SORT_ASC) return (
    <svg className={styles.sortIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="18 15 12 9 6 15"/>
    </svg>
  )
  if (direction === SORT_DESC) return (
    <svg className={styles.sortIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  )
  return (
    <svg className={`${styles.sortIcon} ${styles.sortIconMuted}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="18 15 12 9 6 15"/>
    </svg>
  )
}

export default function CountryTable({ countries }) {
  const [search, setSearch] = useState('')
  const [deletedCodes, setDeletedCodes] = useState(new Set())
  const [sortName, setSortName] = useState(SORT_NONE)
  const [sortPop, setSortPop] = useState(SORT_NONE)
  const [colored, setColored] = useState(false)

  const handleDelete = (code) => {
    setDeletedCodes(prev => new Set([...prev, code]))
  }

  const handleRestore = () => {
    setDeletedCodes(new Set())
  }

  const handleSortName = () => {
    setSortName(nextSort(sortName))
    setSortPop(SORT_NONE)
  }

  const handleSortPop = () => {
    setSortPop(nextSort(sortPop))
    setSortName(SORT_NONE)
  }

  const filteredAndSorted = useMemo(() => {
    let result = countries.filter(c => !deletedCodes.has(c.cca3))

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(c =>
        c.name.common.toLowerCase().includes(q) ||
        c.name.official.toLowerCase().includes(q)
      )
    }

    if (sortName !== SORT_NONE) {
      result = [...result].sort((a, b) => {
        const cmp = a.name.common.localeCompare(b.name.common)
        return sortName === SORT_ASC ? cmp : -cmp
      })
    } else if (sortPop !== SORT_NONE) {
      result = [...result].sort((a, b) => {
        const cmp = (a.population || 0) - (b.population || 0)
        return sortPop === SORT_ASC ? cmp : -cmp
      })
    }

    return result
  }, [countries, deletedCodes, search, sortName, sortPop])

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <SearchBar value={search} onChange={setSearch} />
        <div className={styles.actions}>
          <button
            className={`${styles.btn} ${colored ? styles.btnActive : ''}`}
            onClick={() => setColored(v => !v)}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="13.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="10.5" r="2.5"/><circle cx="8.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="12.5" r="2.5"/>
              <path d="M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
            </svg>
            {colored ? 'Quitar colores' : 'Colorear filas'}
          </button>
          {deletedCodes.size > 0 && (
            <button className={`${styles.btn} ${styles.btnRestore}`} onClick={handleRestore}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.8"/>
              </svg>
              Restaurar ({deletedCodes.size})
            </button>
          )}
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <div className={styles.countBadge}>
          {filteredAndSorted.length} países
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Bandera</th>
              <th className={styles.th}>
                <button className={styles.sortBtn} onClick={handleSortName}>
                  Nombre <SortIcon direction={sortName} />
                </button>
              </th>
              <th className={styles.th}>Nombre oficial</th>
              <th className={styles.th}>
                <button className={styles.sortBtn} onClick={handleSortPop}>
                  Población <SortIcon direction={sortPop} />
                </button>
              </th>
              <th className={styles.th}>Idioma</th>
              <th className={styles.th}>Capital</th>
              <th className={styles.th}></th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.map((country, index) => (
              <tr
                key={country.cca3}
                className={`${styles.tr} ${colored ? (index % 2 === 0 ? styles.even : styles.odd) : ''}`}
              >
                <td className={styles.td}>
                  <Link to={`/country/${country.cca3}`} className={styles.flagLink}>
                    <img
                      src={country.flags?.svg || country.flags?.png}
                      alt={country.flags?.alt || `Bandera de ${country.name.common}`}
                      className={styles.flag}
                      loading="lazy"
                    />
                  </Link>
                </td>
                <td className={styles.td}>
                  <span className={styles.countryName}>{country.name.common}</span>
                </td>
                <td className={styles.td}>
                  <span className={styles.officialName}>{country.name.official}</span>
                </td>
                <td className={styles.td}>
                  <span className={styles.population}>{formatNumber(country.population)}</span>
                </td>
                <td className={styles.td}>
                  <span className={styles.lang}>{getLanguages(country.languages)}</span>
                </td>
                <td className={styles.td}>
                  <span className={styles.capital}>{getCapital(country.capital)}</span>
                </td>
                <td className={styles.td}>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => handleDelete(country.cca3)}
                    aria-label={`Eliminar ${country.name.common}`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
            {filteredAndSorted.length === 0 && (
              <tr>
                <td colSpan="7" className={styles.empty}>
                  <div className={styles.emptyInner}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    </svg>
                    <p>No se encontraron países</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
