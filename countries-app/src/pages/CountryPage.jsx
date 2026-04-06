import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCountry } from '../hooks/useCountry'
import { formatNumber, getLanguages, getCapital, getCurrencies } from '../utils/format'
import styles from './CountryPage.module.css'

function InfoCard({ label, value, accent }) {
  return (
    <div className={styles.infoCard}>
      <span className={styles.infoLabel}>{label}</span>
      <span className={`${styles.infoValue} ${accent ? styles.infoAccent : ''}`}>{value}</span>
    </div>
  )
}

export default function CountryPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const { country, loading, error } = useCountry(code)

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>
          <div className={`${styles.skeletonFlag} loading-skeleton`} />
          <div className={styles.skeletonInfo}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`${styles.skeletonLine} loading-skeleton`} style={{ width: `${60 + Math.random() * 30}%`, animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error || !country) {
    return (
      <div className={styles.page}>
        <div className={styles.errorState}>
          <div className={styles.errorIcon}>404</div>
          <h2>País no encontrado</h2>
          <p>El código de país <strong>{code}</strong> no existe.</p>
          <Link to="/" className={styles.backBtn}>← Volver al inicio</Link>
        </div>
      </div>
    )
  }

  const region = [country.region, country.subregion].filter(Boolean).join(' › ')

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <button className={styles.back} onClick={() => navigate(-1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
          </svg>
          Volver
        </button>

        <div className={styles.hero}>
          <div className={styles.flagSection}>
            <img
              src={country.flags?.svg || country.flags?.png}
              alt={country.flags?.alt || `Bandera de ${country.name.common}`}
              className={styles.flagImg}
            />
            <div className={styles.coatContainer}>
              {country.coatOfArms?.svg && (
                <img
                  src={country.coatOfArms.svg}
                  alt="Escudo de armas"
                  className={styles.coatOfArms}
                />
              )}
            </div>
          </div>

          <div className={styles.info}>
            <div className={styles.names}>
              <h1 className={styles.commonName}>{country.name.common}</h1>
              <p className={styles.officialName}>{country.name.official}</p>
              {country.name.nativeName && (
                <p className={styles.nativeName}>
                  {Object.values(country.name.nativeName)[0]?.official || ''}
                </p>
              )}
            </div>

            <div className={styles.badges}>
              {country.region && <span className={styles.badge}>{country.region}</span>}
              {country.subregion && <span className={`${styles.badge} ${styles.badgeDim}`}>{country.subregion}</span>}
              {country.independent && <span className={`${styles.badge} ${styles.badgeGreen}`}>Independiente</span>}
            </div>

            <div className={styles.grid}>
              <InfoCard label="Capital" value={getCapital(country.capital)} />
              <InfoCard label="Población" value={formatNumber(country.population)} accent />
              <InfoCard label="Área" value={country.area ? `${formatNumber(country.area)} km²` : '—'} />
              <InfoCard label="Idiomas" value={getLanguages(country.languages)} />
              <InfoCard label="Monedas" value={getCurrencies(country.currencies)} />
              <InfoCard label="Región" value={region || '—'} />
              {country.timezones && (
                <InfoCard label="Zona horaria" value={country.timezones[0]} />
              )}
              {country.cca3 && (
                <InfoCard label="Código ISO" value={country.cca3} />
              )}
            </div>

            {country.maps?.googleMaps && (
              <a
                href={country.maps.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapLink}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                Ver en Google Maps
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
