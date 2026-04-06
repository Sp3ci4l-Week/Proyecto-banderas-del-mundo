import { useState, useEffect } from 'react'

export function useCountry(code) {
  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!code) return
    const controller = new AbortController()

    async function fetchCountry() {
      try {
        setLoading(true)
        const res = await fetch(
          `https://restcountries.com/v3.1/alpha/${code}`,
          { signal: controller.signal }
        )
        if (!res.ok) throw new Error(`País no encontrado`)
        const data = await res.json()
        setCountry(data[0])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchCountry()
    return () => controller.abort()
  }, [code])

  return { country, loading, error }
}