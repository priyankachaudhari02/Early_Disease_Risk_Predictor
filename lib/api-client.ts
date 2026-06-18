import axios, { type AxiosInstance } from "axios"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("auth_token")
      window.location.href = "/auth/login"
    }
    return Promise.reject(error)
  },
)

export const authAPI = {
  register: (data: any) => apiClient.post("/auth/register", data),
  login: (data: any) => apiClient.post("/auth/login", data),
  getCurrentUser: () => apiClient.get("/auth/me"),
}

export const predictionsAPI = {
  getAll: () => apiClient.get("/predictions"),
  getById: (id: string) => apiClient.get(`/predictions/${id}`),
  create: (data: any) => apiClient.post("/predictions", data),
  delete: (id: string) => apiClient.delete(`/predictions/${id}`),
}

export const reportsAPI = {
  getAll: () => apiClient.get("/reports"),
  generate: (predictionId: string) => apiClient.post(`/reports/${predictionId}`),
  download: (reportId: string) => apiClient.get(`/reports/${reportId}/download`, { responseType: "blob" }),
}

export const usersAPI = {
  getProfile: (id: string) => apiClient.get(`/users/${id}`),
  updateProfile: (id: string, data: any) => apiClient.put(`/users/${id}`, data),
  updateVitals: (id: string, data: any) => apiClient.post(`/users/${id}/vitals`, data),
}

export const healthAPI = {
  calculateBMI: (data: any) => apiClient.post("/health/calculate-bmi", data),
  getTips: (diseaseType: string) => apiClient.get(`/health/tips/${diseaseType}`),
}

export default apiClient
