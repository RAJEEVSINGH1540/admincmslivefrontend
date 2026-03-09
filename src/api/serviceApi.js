import axiosInstance from './axiosInstance';

const BASE_URL = 'http://localhost:8080';

const serviceApi = {
  // Get all services
  getAll: async () => {
    try {
      const res = await axiosInstance.get('/services');
      // res is the JSON body { success, message, data: [...] }
      // We return res?.data which is the actual array
      return res?.data ?? [];
    } catch (error) {
      console.error('Services fetch failed:', error.message);
      return [];
    }
  },

  // Get single service by ID
  getById: async (id) => {
    try {
      const res = await axiosInstance.get(`/services/${id}`);
      
      // If your API returns { success: true, data: { ... } }
      // res.data gives you the single object.
      // If it returns an array for some reason, we handle that too.
      const serviceData = res?.data;
      return Array.isArray(serviceData) ? serviceData[0] : (serviceData ?? null);
    } catch (error) {
      console.error(`Service fetch failed for ID ${id}:`, error.message);
      return null;
    }
  },

  // Helper for image URLs
  getImageUrl: (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${BASE_URL}${cleanPath}`;
  },
};

export default serviceApi;