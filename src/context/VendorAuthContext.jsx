// src/context/VendorAuthContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getVendorProfile, vendorLogout as apiLogout, refreshVendorToken } from '../api/vendorApi'

const VendorAuthContext = createContext(null)

export const useVendorAuth = () => {
  const context = useContext(VendorAuthContext)
  if (!context) throw new Error('useVendorAuth must be used within VendorAuthProvider')
  return context
}

export const VendorAuthProvider = ({ children }) => {
  const [vendor, setVendor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const loadProfile = useCallback(async () => {
    const token = localStorage.getItem('vendorAccessToken')
    if (!token) {
      setLoading(false)
      return
    }
    try {
      const res = await getVendorProfile()
      setVendor(res.data)
      setIsAuthenticated(true)
    } catch (err) {
      // Try refresh token
      const refreshToken = localStorage.getItem('vendorRefreshToken')
      if (refreshToken) {
        try {
          const refreshRes = await refreshVendorToken(refreshToken)
          localStorage.setItem('vendorAccessToken', refreshRes.data.accessToken)
          localStorage.setItem('vendorRefreshToken', refreshRes.data.refreshToken)
          const profileRes = await getVendorProfile()
          setVendor(profileRes.data)
          setIsAuthenticated(true)
        } catch {
          logout(false)
        }
      } else {
        logout(false)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProfile()
  }, [loadProfile])

  const login = (authResponse) => {
    localStorage.setItem('vendorAccessToken', authResponse.accessToken)
    localStorage.setItem('vendorRefreshToken', authResponse.refreshToken)
    setVendor(authResponse)
    setIsAuthenticated(true)
  }

  const logout = async (callApi = true) => {
    if (callApi) {
      try {
        await apiLogout()
      } catch {
        // ignore
      }
    }
    localStorage.removeItem('vendorAccessToken')
    localStorage.removeItem('vendorRefreshToken')
    setVendor(null)
    setIsAuthenticated(false)
  }

  return (
    <VendorAuthContext.Provider value={{ vendor, loading, isAuthenticated, login, logout, loadProfile }}>
      {children}
    </VendorAuthContext.Provider>
  )
}