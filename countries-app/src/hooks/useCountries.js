import { useState, useEffect } from 'react'

const API_URL = 'https://restcountries.com/v3.1/all?fields=name,flags,population,languages,capital,cca3,region,currencies'

export function useCountries() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchCountries() {
      try {
        setLoading(true)
        const res = await fetch(API_URL, { signal: controller.signal })
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
        const data = await res.json()
        setCountries(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchCountries()
    return () => controller.abort()
  }, [])

  return { countries, loading, error }
}