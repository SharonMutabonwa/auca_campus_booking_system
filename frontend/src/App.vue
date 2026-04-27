<script setup>
import { useAuthStore } from './stores/authStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

// Restore auth header on app startup
authStore.initAuth()

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div>
    <nav v-if="authStore.isAuthenticated" class="navbar">
      <div class="nav-brand">
        <img src="/C:/Users/Odeth/.gemini/antigravity/brain/3b3deafb-1463-4c48-a636-a083242b0400/auca_logo_clean_1777231763827.png" alt="AUCA Logo" class="brand-logo" />
        <span>AUCA Events</span>
      </div>
      <div class="nav-links">
        <router-link to="/" class="nav-link">Home</router-link>
        <router-link to="/my-bookings" class="nav-link">My Bookings</router-link>
      </div>
      <div class="nav-actions">
        <span class="nav-user">{{ authStore.userName }}</span>
        <button @click="handleLogout" class="logout-btn">Logout</button>
      </div>
    </nav>

    <router-view />
  </div>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2.5rem;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 2px solid #0056b3; /* School Blue */
  margin-bottom: 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.4rem;
  font-weight: 800;
  color: #0056b3;
  letter-spacing: -0.01em;
}

.brand-logo {
  height: 40px;
  width: auto;
}

.nav-links {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-link {
  color: #64748b;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.05rem;
  transition: color 0.2s;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: #0056b3;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-user {
  color: #64748b;
  font-weight: 500;
  font-size: 0.95rem;
}

.logout-btn {
  padding: 8px 18px;
  font-size: 0.85rem;
  background: white;
  color: #dc2626;
  border: 1px solid rgba(220, 38, 38, 0.3);
  border-radius: 8px;
  transition: all 0.2s ease;
}

.logout-btn:hover {
  background: #fef2f2;
  border-color: #dc2626;
  transform: translateY(-1px);
}

</style>
