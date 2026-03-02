import { useState, useEffect, useCallback, useRef } from 'react'
import { contactApi } from '../api/aboutApi'

const useContactPage = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const intervalRef = useRef(null)

  const fetchData = useCallback(async (showLoader = false) => {
    try {
      if (showLoader) setLoading(true)
      setError(null)
      const result = await contactApi.getPage()
      if (Array.isArray(result) && result.length > 0) {
        setData(result[0])
      } else if (result && !Array.isArray(result) && result.id) {
        setData(result)
      } else {
        setData(null)
      }
    } catch (err) {
      setError(err.message || 'Failed to load contact page')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData(true)
  }, [fetchData])

  useEffect(() => {
    intervalRef.current = setInterval(() => fetchData(false), 3000)
    return () => clearInterval(intervalRef.current)
  }, [fetchData])

  return { data, loading, error, refetch: () => fetchData(true) }
}

export default useContactPage