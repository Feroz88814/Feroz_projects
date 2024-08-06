import axios from 'axios'
import { base_url_app } from './base'
import Cookies from 'js-cookie'

const api = axios.create({
  baseURL: base_url_app,
})

// Add a request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('actu_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// Add a response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      try {
        const refreshToken = localStorage.getItem('refreshToken')
        const config = {
          headers: { Authorization: `Bearer ` + refreshToken },
        }
        const response = await axios.get(
          base_url_app + '/token/refresh-token',
          config,
        )
        const { accessToken } = response.data

        localStorage.setItem('actu_token', accessToken)
        originalRequest.headers.Authorization = `Bearer ${accessToken}`
        return axios(originalRequest)
      } catch (error) {
        // localStorage.removeItem('actu_token')
        // localStorage.removeItem('userDetails')
        // localStorage.removeItem('refreshToken')
        Cookies.remove('authToken', { path: '' })
        // localStorage.removeItem('80%data')
        // localStorage.removeItem('user')
        // localStorage.removeItem('revenue')
        // localStorage.removeItem('industry')
        // Handle refresh token error or redirect to login
        localStorage.clear()
        localStorage.setItem(
          'toastMessage',
          'Session expired. Please login again',
        )
        window.location.href = '/login'
      }
    }

    return Promise.reject(error)
  },
)

export default api
