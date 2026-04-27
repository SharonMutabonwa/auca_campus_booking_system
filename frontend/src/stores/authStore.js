import { defineStore } from 'pinia'
import axios from 'axios'

const API_URL = 'http://localhost:8081/api/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: JSON.parse(localStorage.getItem('user')) || null,
    loading: false,
    error: null
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
    userName: (state) => state.user?.name || '',
    studentId: (state) => state.user?.studentId || ''
  },
  actions: {
    async login(email, password) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post(`${API_URL}/login`, { email, password })
        const { token, name, studentId } = response.data
        this.token = token
        this.user = { name, studentId, email }
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(this.user))
        // Set default Authorization header for all future requests
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
        return response.data
      } catch (err) {
        this.error = err.response?.data || 'Login failed'
        throw err
      } finally {
        this.loading = false
      }
    },
    async register(name, studentId, email, password) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post(`${API_URL}/register`, { name, studentId, email, password })
        return response.data
      } catch (err) {
        this.error = err.response?.data || 'Registration failed'
        throw err
      } finally {
        this.loading = false
      }
    },
    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      delete axios.defaults.headers.common['Authorization']
    },
    // Call this on app startup to restore the token header
    initAuth() {
      if (this.token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`
      }
    }
  }
})
