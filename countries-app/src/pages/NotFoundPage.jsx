import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.number}>404</div>
        <div className={styles.globe}>🌐</div>
        <h1 className={styles.title}>Página no encontrada</h1>
        <p className={styles.desc}>
          Parece que te has perdido en el mapa. Esta ruta no existe.
        </p>
        <Link to="/" className={styles.homeBtn}>
          Volver al inicio
        </Link>
      </div>
    </div>
  )
}
