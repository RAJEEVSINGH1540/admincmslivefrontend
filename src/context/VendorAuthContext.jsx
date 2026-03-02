// src/context/VendorAuthContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { vendorAuthApi } from '../api/vendorAuthApi'

const VendorAuthContext = createContext(null)

export const useVendorAuth = () => {
  const context = useContext(VendorAuthContext)
  if (!context) throw new Error('useVendorAuth must be used within VendorAuthProvider')
  return context
}

export const VendorAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [accessToken, setAccessToken] = useState(null)
  const [refreshToken, setRefreshToken] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('vendor_access_token')
    const storedRefresh = localStorage.getItem('vendor_refresh_token')
    const storedUser = localStorage.getItem('vendor_user')

    if (storedToken && storedUser) {
      setAccessToken(storedToken)
      setRefreshToken(storedRefresh)
      setUser(JSON.parse(storedUser))
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const saveAuth = useCallback((authData) => {
    const userData = {
      id: authData.id,
      name: authData.name,
      email: authData.email,
      organisation: authData.organisation,
      designation: authData.designation,
      phoneNumber: authData.phoneNumber,
      licenseNumber: authData.licenseNumber,
      role: authData.role,
      isEmailVerified: authData.isEmailVerified,
    }
    setUser(userData)
    setAccessToken(authData.accessToken)
    setRefreshToken(authData.refreshToken)
    setIsAuthenticated(true)

    localStorage.setItem('vendor_access_token', authData.accessToken)
    localStorage.setItem('vendor_refresh_token', authData.refreshToken)
    localStorage.setItem('vendor_user', JSON.stringify(userData))
  }, [])

  const login = useCallback(async (email, password) => {
    const data = await vendorAuthApi.login({ email, password })
    saveAuth(data)
    return data
  }, [saveAuth])

  const register = useCallback(async (formData) => {
    const data = await vendorAuthApi.register(formData)
    return data
  }, [])

  const logout = useCallback(async () => {
    try {
      if (accessToken) {
        await vendorAuthApi.logout(accessToken)
      }
    } catch {
      // Ignore logout errors
    } finally {
      setUser(null)
      setAccessToken(null)
      setRefreshToken(null)
      setIsAuthenticated(false)
      localStorage.removeItem('vendor_access_token')
      localStorage.removeItem('vendor_refresh_token')
      localStorage.removeItem('vendor_user')
    }
  }, [accessToken])

  const refreshAccessToken = useCallback(async () => {
    if (!refreshToken) {
      logout()
      return null
    }
    try {
      const data = await vendorAuthApi.refreshToken(refreshToken)
      saveAuth(data)
      return data.accessToken
    } catch {
      logout()
      return null
    }
  }, [refreshToken, saveAuth, logout])

  const fetchProfile = useCallback(async () => {
    if (!accessToken) return null
    try {
      const profile = await vendorAuthApi.getProfile(accessToken)
      setUser((prev) => ({ ...prev, ...profile }))
      return profile
    } catch {
      return null
    }
  }, [accessToken])

  const value = {
    user,
    accessToken,
    refreshToken,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    refreshAccessToken,
    fetchProfile,
  }

  return (
    <VendorAuthContext.Provider value={value}>
      {children}
    </VendorAuthContext.Provider>
  )
}