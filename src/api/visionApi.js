// src/api/visionApi.js
import axiosInstance from './axiosInstance' // adjust the import path as needed

export const visionApi = {
  get: async () => {
    try {
      const res = await axiosInstance.get('/vision')
      return res.data || null
    } catch (err) {
      console.error('Failed to fetch vision data:', err)
      return null
    }
  },
}