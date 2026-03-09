import axiosInstance from './axiosInstance'

export const journeyApi = {
  getConfig: () => axiosInstance.get('/journey/config'),
  getActiveMilestones: () => axiosInstance.get('/journey/milestones/active'),

  getAll: async () => {
    const [configRes, milestonesRes] = await Promise.all([
      axiosInstance.get('/journey/config'),
      axiosInstance.get('/journey/milestones/active'),
    ])
    return {
      config: configRes.data,
      milestones: milestonesRes.data,
    }
  },
}