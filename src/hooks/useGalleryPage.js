import { useState, useEffect, useCallback, useRef } from 'react'
import { galleryApi } from '../api/aboutApi'

const useGalleryPage = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const intervalRef = useRef(null)

  const fetchData = useCallback(async (showLoader = false) => {
    try {
      if (showLoader) setLoading(true)
      setError(null)
      const data = await galleryApi.getAll()
      setCategories(data)
    } catch (err) {
      setError(err.message)
    } finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchData(true) }, [fetchData])
  useEffect(() => {
    intervalRef.current = setInterval(() => fetchData(false), 3000)
    return () => clearInterval(intervalRef.current)
  }, [fetchData])

  return { categories, loading, error, refetch: () => fetchData(true) }
}

export default useGalleryPage