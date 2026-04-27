<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const authStore = useAuthStore()
const router = useRouter()

const name = ref('')
const studentId = ref('')
const email = ref('')
const password = ref('')
const errorMsg = ref('')
const successMsg = ref('')

const handleRegister = async () => {
  errorMsg.value = ''
  successMsg.value = ''
  try {
    await authStore.register(name.value, studentId.value, email.value, password.value)
    successMsg.value = 'Account created! Redirecting to login...'
    setTimeout(() => router.push('/login'), 1500)
  } catch (err) {
    errorMsg.value = typeof authStore.error === 'string' ? authStore.error : 'Registration failed. Please try again.'
  }
}
</script>

<template>
  <div class="auth-container">
    <div class="glass-panel auth-card">
      <img src="/C:/Users/Odeth/.gemini/antigravity/brain/3b3deafb-1463-4c48-a636-a083242b0400/auca_logo_clean_1777231763827.png" alt="AUCA Logo" class="auth-logo" />
      <h1 class="auth-title">Create Account</h1>
      <p class="auth-subtitle">Join the AUCA Campus Events platform</p>

      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="form-group">
          <label for="name">Full Name</label>
          <input type="text" id="name" v-model="name" class="input-field" placeholder="John Doe" required />
        </div>

        <div class="form-group">
          <label for="studentId">Student ID</label>
          <input type="text" id="studentId" v-model="studentId" class="input-field" placeholder="AUCA-12345" required />
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" v-model="email" class="input-field" placeholder="student@auca.ac.rw" required />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input type="password" id="password" v-model="password" class="input-field" placeholder="••••••••" required />
        </div>

        <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
        <p v-if="successMsg" class="success-msg">{{ successMsg }}</p>

        <button type="submit" class="auth-btn" :disabled="authStore.loading">
          {{ authStore.loading ? 'Creating account...' : 'Create Account' }}
        </button>
      </form>

      <p class="auth-footer">
        Already have an account? <router-link to="/login" class="auth-link">Sign in</router-link>
      </p>
    </div>
  </div>
</template>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
}

.auth-card {
  width: 100%;
  max-width: 420px;
  animation: fade-up 0.6s ease-out;
}

@keyframes fade-up {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.auth-logo {
  height: 80px;
  width: auto;
  margin: 0 auto 1.5rem auto;
  display: block;
}

.auth-title {
  font-size: 2rem;
  margin-bottom: 4px;
  color: #0056b3;
}

.auth-subtitle {
  color: var(--text-dim);
  margin-top: 0;
  margin-bottom: 2rem;
}

.auth-form {
  text-align: left;
}

.auth-btn {
  width: 100%;
  padding: 14px;
  margin-top: 1.5rem;
  font-size: 1rem;
  background: var(--primary);
  border: none;
  border-radius: 12px;
  color: white;
  font-weight: 600;
  box-shadow: 0 4px 14px rgba(0, 86, 179, 0.2);
  cursor: pointer;
}

.auth-btn:hover {
  background: var(--primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 86, 179, 0.15);
}

.auth-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.auth-footer {
  color: var(--text-dim);
  margin-top: 2rem;
}

.auth-link {
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
}

.auth-link:hover {
  text-decoration: underline;
}

.error-msg {
  color: #dc2626;
  font-size: 0.9rem;
}

.success-msg {
  color: #059669;
  font-size: 0.9rem;
}
</style>
