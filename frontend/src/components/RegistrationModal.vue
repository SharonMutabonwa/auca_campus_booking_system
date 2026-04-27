<script setup>
import { ref } from 'vue'
import { useRegistrationStore } from '../stores/registrationStore'

const props = defineProps({
  event: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close', 'success'])
const registrationStore = useRegistrationStore()

const studentName = ref('')
const studentId = ref('')
const submitError = ref('')

const handleSubmit = async () => {
  if (!studentName.value || !studentId.value) {
    submitError.value = 'Please fill in all fields'
    return
  }

  try {
    submitError.value = ''
    await registrationStore.createRegistration({
      eventId: props.event.id,
      studentName: studentName.value,
      studentId: studentId.value
    })
    
    emit('success')
  } catch (err) {
    submitError.value = err.response?.data?.message || err.message || 'Failed to register'
  }
}
</script>

<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="glass-panel modal-content">
      <h2>Register for Event</h2>
      <p class="event-info">You are registering for <strong>{{ event.title }}</strong></p>

      <form @submit.prevent="handleSubmit" class="registration-form">
        <div class="form-group">
          <label for="studentName">Student Name</label>
          <input 
            type="text" 
            id="studentName" 
            v-model="studentName" 
            class="input-field"
            placeholder="John Doe"
            required
          />
        </div>
        
        <div class="form-group">
          <label for="studentId">Student ID</label>
          <input 
            type="text" 
            id="studentId" 
            v-model="studentId" 
            class="input-field"
            placeholder="AUCA-12345"
            required
          />
        </div>

        <p v-if="submitError" class="error-msg">{{ submitError }}</p>

        <div class="modal-actions">
          <button type="button" @click="$emit('close')" class="cancel-btn">Cancel</button>
          <button type="submit" class="submit-btn" :disabled="registrationStore.loading">
            {{ registrationStore.loading ? 'Registering...' : 'Confirm Registration' }}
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
  max-width: 500px;
  animation: modal-pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes modal-pop {
  0% { transform: scale(0.9); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

h2 {
  margin-top: 0;
  color: #ffffff;
  font-weight: 800;
  letter-spacing: -0.01em;
}

.event-info {
  color: var(--text-dim);
  margin-bottom: 2rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border-light);
  font-size: 1.05rem;
}

.event-info strong {
  color: #ffffff;
  font-weight: 600;
}

.registration-form {
  text-align: left;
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
  box-shadow: none;
}

.cancel-btn:hover {
  background-color: rgba(255, 255, 255, 0.05);
  transform: translateY(-1px);
  color: #ffffff;
}

.submit-btn {
  background: #10b981; /* Emerald 500 */
  box-shadow: 0 4px 14px rgba(16, 185, 129, 0.3);
}

.submit-btn:hover {
  background: #059669;
  box-shadow: 0 6px 20px rgba(16, 185, 129, 0.2);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.error-msg {
  color: #f87171;
  font-size: 0.9rem;
  margin-top: 0.5rem;
}

</style>
