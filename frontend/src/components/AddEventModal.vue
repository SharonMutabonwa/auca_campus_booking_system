<script setup>
import { ref } from 'vue'
import { useEventStore } from '../stores/eventStore'

const emit = defineEmits(['close', 'success'])
const eventStore = useEventStore()

const title = ref('')
const description = ref('')
const location = ref('')
const capacity = ref('')
const date = ref('')
const submitError = ref('')

const handleSubmit = async () => {
  if (!title.value || !description.value || !location.value || !capacity.value || !date.value) {
    submitError.value = 'Please fill in all fields'
    return
  }

  try {
    submitError.value = ''
    await eventStore.createEvent({
      title: title.value,
      description: description.value,
      location: location.value,
      capacity: parseInt(capacity.value),
      date: date.value
    })
    emit('success')
    emit('close')
  } catch (err) {
    submitError.value = err.response?.data?.message || err.message || 'Failed to create event'
  }
}
</script>

<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="glass-panel modal-content">
      <h2>Add New Campus Event</h2>
      <p class="subtitle">Create an event for students to register.</p>

      <form @submit.prevent="handleSubmit" class="event-form">
        <div class="form-group">
          <label for="title">Event Title</label>
          <input type="text" id="title" v-model="title" class="input-field" placeholder="e.g., Tech Summit 2026" required />
        </div>

        <div class="form-group">
          <label for="date">Date & Time</label>
          <input type="datetime-local" id="date" v-model="date" class="input-field" required />
        </div>

        <div class="form-group">
          <label for="location">Location</label>
          <input type="text" id="location" v-model="location" class="input-field" placeholder="e.g., Masoro Campus Hall" required />
        </div>

        <div class="form-group">
          <label for="capacity">Capacity</label>
          <input type="number" id="capacity" v-model="capacity" class="input-field" placeholder="e.g., 500" required />
        </div>

        <div class="form-group">
          <label for="description">Description</label>
          <textarea id="description" v-model="description" class="input-field textarea" placeholder="Tell students what the event is about..." required></textarea>
        </div>

        <p v-if="submitError" class="error-msg">{{ submitError }}</p>

        <div class="modal-actions">
          <button type="button" @click="$emit('close')" class="cancel-btn">Cancel</button>
          <button type="submit" class="submit-btn" :disabled="eventStore.loading">
            {{ eventStore.loading ? 'Creating...' : 'Create Event' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  width: 90%;
  max-width: 600px;
  animation: modal-pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes modal-pop {
  0% { transform: scale(0.9); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

h2 {
  margin-top: 0;
  color: #0056b3;
  font-weight: 800;
}

.subtitle {
  color: var(--text-dim);
  margin-bottom: 2rem;
}

.event-form {
  text-align: left;
}

.textarea {
  height: 100px;
  resize: vertical;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
}

.cancel-btn {
  background-color: transparent;
  color: var(--text-dim);
  border: 1px solid var(--border-light);
}

.cancel-btn:hover {
  background-color: #f8fafc;
  color: #1e293b;
}

.submit-btn {
  background: #0056b3;
  box-shadow: 0 4px 14px rgba(0, 86, 179, 0.3);
}

.submit-btn:hover {
  background: #004494;
}

.error-msg {
  color: #dc2626;
  font-size: 0.9rem;
}
</style>
