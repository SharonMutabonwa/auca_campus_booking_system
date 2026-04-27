<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/authStore'
import EventList from '../components/EventList.vue'
import RegistrationModal from '../components/RegistrationModal.vue'
import AddEventModal from '../components/AddEventModal.vue'

const authStore = useAuthStore()

const showModal = ref(false)
const showAddModal = ref(false)
const selectedEvent = ref(null)
const successMessage = ref('')

const openRegistrationModal = (event) => {
  selectedEvent.value = event
  showModal.value = true
  successMessage.value = ''
}

const handleRegistrationSuccess = () => {
  showModal.value = false
  successMessage.value = `Successfully registered for ${selectedEvent.value.title}!`
  setTimeout(() => {
    successMessage.value = ''
  }, 5000)
}

const handleAddSuccess = () => {
  showAddModal.value = false
  successMessage.value = 'New event created successfully!'
  setTimeout(() => {
    successMessage.value = ''
  }, 5000)
}
</script>

<template>
  <div>
    <header class="app-header">
      <div class="header-content">
        <div>
          <h1>Campus Event Booking</h1>
          <p class="subtitle">Welcome, {{ authStore.userName }}! Discover and register for upcoming AUCA events.</p>
        </div>
        <button @click="showAddModal = true" class="add-event-btn">+ Add New Event</button>
      </div>
    </header>

    <div v-if="successMessage" class="success-alert">
      {{ successMessage }}
    </div>

    <main>
      <EventList @register="openRegistrationModal" />
    </main>

    <RegistrationModal
      v-if="showModal"
      :event="selectedEvent"
      @close="showModal = false"
      @success="handleRegistrationSuccess"
    />

    <AddEventModal
      v-if="showAddModal"
      @close="showAddModal = false"
      @success="handleAddSuccess"
    />
  </div>
</template>

<style scoped>
.app-header {
  margin-bottom: 3rem;
  text-align: left;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.subtitle {
  color: var(--text-dim);
  font-size: 1.1rem;
  margin-top: -1.5rem;
}

.add-event-btn {
  background-color: white;
  color: #0056b3;
  border: 2px solid #0056b3;
  font-weight: 700;
}

.add-event-btn:hover {
  background-color: #f0f9ff;
  color: #004494;
  border-color: #004494;
}

.success-alert {
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
  border: 1px solid rgba(16, 185, 129, 0.2);
  padding: 1.25rem;
  border-radius: 12px;
  margin: 0 auto 2.5rem auto;
  max-width: 600px;
  font-weight: 500;
  backdrop-filter: blur(8px);
  animation: slide-down 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slide-down {
  from { transform: translateY(-20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
</style>
