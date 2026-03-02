// src/api/vendorApi.js
import axiosInstance from './axiosInstance'

export const vendorApi = {
  getFormConfig: async () => {
    const res = await axiosInstance.get('/vendor/forms')
    // res = { success: true, message: "...", data: [...] }
    // res is already response.data due to interceptor
    return res.data
  },

  submitForm: async (data) => {
    const res = await axiosInstance.post('/vendor/submissions', data)
    return res.data
  },
}