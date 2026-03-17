// src/api/mediaDetailApi.js
import axiosInstance from './axiosInstance'

const BASE = '/media-detail'

export const mediaDetailApi = {
  // Get single article by ID (public - includes otherNews)
  getById: (id) => axiosInstance.get(`${BASE}/${id}`),

  // Get all active articles (for listing/navigation)
  getAllActive: () => axiosInstance.get(`${BASE}/active`),
}