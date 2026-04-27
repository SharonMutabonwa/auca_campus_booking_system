<script setup>
import { onMounted } from 'vue'
import { useEventStore } from '../stores/eventStore'

const eventStore = useEventStore()

const emit = defineEmits(['register'])

onMounted(() => {
  eventStore.fetchEvents()
})

const handleRegister = (event) => {
  emit('register', event)
}
</script>

<template>
  <div class="events-container">
    <div v-if="eventStore.loading" class="loading">Loading events...</div>
    <div v-else-if="eventStore.error" class="error">{{ eventStore.error }}</div>
    
    <div v-else-if="eventStore.events.length === 0" class="no-events">
      <p>No upcoming events available at the moment.</p>
    </div>

    <div v-else class="events-grid">
      <div v-for="event in eventStore.events" :key="event.id" class="glass-panel event-card">
        <h3 class="event-title">{{ event.title }}</h3>
        <p class="event-date">{{ new Date(event.date).toLocaleDateString() }} at {{ new Date(event.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }}</p>
        <p class="event-location">{{ event.location }}</p>
        <p class="event-desc">{{ event.description }}</p>
        
        <div class="event-footer">
          <span class="capacity">
            Capacity: {{ event.capacity }}
          </span>
          <button @click="handleRegister(event)" class="register-btn">Register</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.events-container {
  margin-top: 2rem;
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
  color: #334155; /* Slate 700 */
  line-height: 1.6;
}

.event-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-light);
}

.capacity {
  background: rgba(0, 86, 179, 0.05);
  color: #0056b3;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  border: 1px solid rgba(0, 86, 179, 0.1);
}

.register-btn {
  background: var(--primary);
  border: none;
  font-size: 0.9rem;
  padding: 10px 20px;
}

.loading, .error, .no-events {
  margin: 5rem 0;
  font-size: 1.1rem;
  color: var(--text-dim);
}

.error {
  color: #dc2626;
}

</style>
