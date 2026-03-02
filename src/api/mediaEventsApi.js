import axiosInstance from './axiosInstance'

export const mediaEventsApi = {
  get: async () => {
    try {
      const res = await axiosInstance.get('/media-events')
      return res?.data ?? null
    } catch (error) {
      console.error('Media events fetch failed:', error.message)
      return null
    }
  },
}