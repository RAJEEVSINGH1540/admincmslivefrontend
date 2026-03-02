import axiosInstance from './axiosInstance'

export const aboutApi = {
  getAll: () => axiosInstance.get('/about'),
}

export const galleryApi = {
  getAll: () => axiosInstance.get('/gallery'),
  getById: (id) => axiosInstance.get(`/gallery/${id}`),
}

export const contactApi = {
  getPage: () => axiosInstance.get('/contact-page'),
  submitForm: (data) => axiosInstance.post('/contact-submissions', data),
}