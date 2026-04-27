import { defineStore } from 'pinia'
import axios from 'axios'

const API_URL = 'http://localhost:8081/api/registrations'

export const useRegistrationStore = defineStore('registration', {
  state: () => ({
    registrations: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchRegistrations() {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get(API_URL)
        this.registrations = response.data
      } catch (err) {
        this.error = err.message || 'Failed to fetch registrations'
        console.error('Error fetching registrations:', err)
      } finally {
        this.loading = false
      }
    },
    async fetchRegistrationsByStudent(studentId) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get(`${API_URL}/student/${studentId}`)
        this.registrations = response.data
      } catch (err) {
        this.error = err.message || 'Failed to fetch student registrations'
        console.error('Error fetching student registrations:', err)
      } finally {
        this.loading = false
      }
    },
    async createRegistration(registrationData) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post(API_URL, registrationData)
        this.registrations.push(response.data)
        return response.data
      } catch (err) {
        this.error = err.message || 'Failed to create registration'
        console.error('Error creating registration:', err)
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})
