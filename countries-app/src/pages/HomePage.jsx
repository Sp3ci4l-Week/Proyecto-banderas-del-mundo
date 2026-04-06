import { useCountries } from '../hooks/useCountries'
import CountryTable from '../components/CountryTable'
import styles from './HomePage.module.css'

export default function HomePage() {
  const { countries, loading, error } = useCountries()

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <span className={styles.logoGlobe}>🌍</span>
            <span className={styles.logoText}>Countries<span className={styles.logoAccent}>Explorer</span></span>
          </div>
          <p className={styles.subtitle}>Explora los {countries.length || '...'} países del mundo</p>
        </div>
      </header>

      <main className={styles.main}>
        {loading && (
          <div className={styles.loadingState}>
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`${styles.skeletonRow} loading-skeleton`} style={{ animationDelay: `${i * 0.08}s` }} />
            ))}
          </div>
        )}

        {error && (
          <div className={styles.errorState}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <h3>Error al cargar los países</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && countries.length > 0 && (
          <CountryTable countries={countries} />
        )}
      </main>
    </div>
  )
}
