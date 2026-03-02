import { useState, useEffect, useCallback, useRef } from 'react'
import { aboutApi } from '../api/aboutApi'

const POLL_INTERVAL = 3000

const useAboutPage = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const intervalRef = useRef(null)

  const fetchData = useCallback(async (showLoader = false) => {
    try {
      if (showLoader) setLoading(true)
      setError(null)
      const result = await aboutApi.getAll()
      setData(result)
    } catch (err) {
      setError(err.message || 'Failed to load page data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData(true)
  }, [fetchData])

  useEffect(() => {
    intervalRef.current = setInterval(() => fetchData(false), POLL_INTERVAL)
    return () => clearInterval(intervalRef.current)
  }, [fetchData])

  return { data, loading, error, refetch: () => fetchData(true) }
}

export default useAboutPage