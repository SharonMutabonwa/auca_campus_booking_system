<script setup>
import { onMounted, computed } from 'vue'
import { useRegistrationStore } from '../stores/registrationStore'
import { useEventStore } from '../stores/eventStore'
import { useAuthStore } from '../stores/authStore'

const registrationStore = useRegistrationStore()
const eventStore = useEventStore()
const authStore = useAuthStore()

onMounted(async () => {
  // Fetch user's registrations and all events to cross-reference
  if (authStore.studentId) {
    await Promise.all([
      registrationStore.fetchRegistrationsByStudent(authStore.studentId),
      eventStore.fetchEvents()
    ])
  }
})

const myEvents = computed(() => {
  if (!registrationStore.registrations.length || !eventStore.events.length) return []
  
  const registeredEventIds = registrationStore.registrations.map(reg => reg.eventId)
  return eventStore.events.filter(event => registeredEventIds.includes(event.id))
})
</script>

<template>
  <div class="my-bookings-container">
    <header class="app-header">
      <h2>My Booked Events</h2>
      <p class="subtitle">Here are the events you have registered for.</p>
    </header>

    <div v-if="registrationStore.loading || eventStore.loading" class="loading">Loading your bookings...</div>
    <div v-else-if="registrationStore.error" class="error">{{ registrationStore.error }}</div>
    
    <div v-else-if="myEvents.length === 0" class="no-events">
      <p>You haven't booked any events yet.</p>
    </div>

    <div v-else class="events-grid">
      <div v-for="event in myEvents" :key="event.id" class="glass-panel event-card">
        <h3 class="event-title">{{ event.title }}</h3>
        <p class="event-date">{{ new Date(event.date).toLocaleDateString() }} at {{ new Date(event.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }}</p>
        <p class="event-location">{{ event.location }}</p>
        <p class="event-desc">{{ event.description }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.my-bookings-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.app-header {
  margin-bottom: 2rem;
  text-align: left;
}

.app-header h2 {
  color: #0056b3;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: var(--text-dim);
  font-size: 1.1rem;
  margin-top: 0;
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  padding: 1rem 0;
}

.event-card {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.event-title {
  margin: 0 0 10px 0;
  font-size: 1.5rem;
  color: #0056b3;
  font-weight: 700;
}

.event-date, .event-location {
  color: var(--text-dim);
  font-size: 0.9rem;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.event-desc {
  margin: 16px 0;
  flex-grow: 1;
  color: #334155;
  line-height: 1.6;
}

.loading, .error, .no-events {
  margin: 5rem 0;
  font-size: 1.1rem;
  color: var(--text-dim);
  text-align: center;
}

.error {
  color: #dc2626;
}
</style>
