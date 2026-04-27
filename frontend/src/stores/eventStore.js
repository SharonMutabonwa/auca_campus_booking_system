import { defineStore } from 'pinia'
import axios from 'axios'

const API_URL = 'http://localhost:8081/api/events'

export const useEventStore = defineStore('event', {
  state: () => ({
    events: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchEvents() {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get(API_URL)
        this.events = response.data
      } catch (err) {
        this.error = err.message || 'Failed to fetch events'
        console.error('Error fetching events:', err)
      } finally {
        this.loading = false
      }
    },
    async createEvent(eventData) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post(API_URL, eventData)
        this.events.push(response.data)
        return response.data
      } catch (err) {
        this.error = err.message || 'Failed to create event'
        console.error('Error creating event:', err)
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})
