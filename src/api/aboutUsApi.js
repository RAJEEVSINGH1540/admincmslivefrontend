import axiosInstance from './axiosInstance'

const aboutUsApi = {
  getGlance: () => axiosInstance.get('/aboutus/glance'),
  getThinking: () => axiosInstance.get('/aboutus/thinking'),        // Public endpoint - plain strings
  getVerticals: () => axiosInstance.get('/aboutus/verticals'),
}

export default aboutUsApi