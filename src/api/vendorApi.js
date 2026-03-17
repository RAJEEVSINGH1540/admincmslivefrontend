// src/api/vendorApi.js
import axiosInstance from './axiosInstance'

// ==================== AUTH ====================
export const vendorRegister = (data) => axiosInstance.post('/vendor/auth/register', data)
export const vendorLogin = (data) => axiosInstance.post('/vendor/auth/login', data)
export const vendorLogout = () => {
  const token = localStorage.getItem('vendorAccessToken')
  return axiosInstance.post('/vendor/auth/logout', {}, {
    headers: { Authorization: `Bearer ${token}` }
  })
}
export const getVendorProfile = () => {
  const token = localStorage.getItem('vendorAccessToken')
  return axiosInstance.get('/vendor/auth/profile', {
    headers: { Authorization: `Bearer ${token}` }
  })
}
export const refreshVendorToken = (refreshToken) =>
  axiosInstance.post('/vendor/auth/refresh-token', { refreshToken })
export const resendVerification = (email) =>
  axiosInstance.post('/vendor/auth/resend-verification', { email })
export const forgotPassword = (data) =>
  axiosInstance.post('/vendor/auth/forgot-password', data)
export const resetPassword = (data) =>
  axiosInstance.post('/vendor/auth/reset-password', data)

// ==================== FORM FIELDS (Public) ====================
export const getActiveFormFields = () => axiosInstance.get('/vendor/forms/active')