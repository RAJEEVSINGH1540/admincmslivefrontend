// src/hooks/useVendorForm.js
import { useState, useEffect, useCallback, useRef } from 'react'
import { vendorApi } from '../api/vendorApi'

const useVendorForm = () => {
  const [formConfig, setFormConfig] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const intervalRef = useRef(null)

  const fetchData = useCallback(async (showLoader = false) => {
    try {
      if (showLoader) setLoading(true)
      setError(null)

      const result = await vendorApi.getFormConfig()
      // result = response from API
      // Due to interceptor: axiosInstance returns response.data = { success, message, data }
      // Then vendorApi does res.data = the actual payload

      console.log('Vendor form API result:', result)  // Debug

      if (Array.isArray(result) && result.length > 0) {
        setFormConfig(result[0])
      } else if (result && !Array.isArray(result) && result.id) {
        setFormConfig(result)
      } else {
        setFormConfig(null)
      }
    } catch (err) {
      console.error('Vendor form fetch error:', err)
      setError(err.message || 'Failed to load vendor form')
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

  return { formConfig, loading, error, refetch: () => fetchData(true) }
}

export default useVendorForm