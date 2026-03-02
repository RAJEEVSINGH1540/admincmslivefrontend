// src/api/vendorAuthApi.js
import axiosInstance from './axiosInstance'

export const vendorAuthApi = {
  register: async (data) => {
    const res = await axiosInstance.post('/vendor/auth/register', data)
    return res.data
  },

  login: async (data) => {
    const res = await axiosInstance.post('/vendor/auth/login', data)
    return res.data
  },

  refreshToken: async (refreshToken) => {
    const res = await axiosInstance.post('/vendor/auth/refresh-token', { refreshToken })
    return res.data
  },

  forgotPassword: async (email) => {
    const res = await axiosInstance.post('/vendor/auth/forgot-password', { email })
    return res.data
  },

  resetPassword: async (data) => {
    const res = await axiosInstance.post('/vendor/auth/reset-password', data)
    return res.data
  },

  changePassword: async (data, token) => {
    const res = await axiosInstance.post('/vendor/auth/change-password', data, {
      headers: { Authorization: `Bearer ${token}` },
    })
    return res.data
  },

  getProfile: async (token) => {
    const res = await axiosInstance.get('/vendor/auth/profile', {
      headers: { Authorization: `Bearer ${token}` },
    })
    return res.data
  },

  logout: async (token) => {
    const res = await axiosInstance.post('/vendor/auth/logout', {}, {
      headers: { Authorization: `Bearer ${token}` },
    })
    return res.data
  },

  resendVerification: async (email) => {
    const res = await axiosInstance.post('/vendor/auth/resend-verification', { email })
    return res.data
  },
}