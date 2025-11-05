<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <nav class="navbar">
    <div class="navbar-container">
      <div class="nav-brand">
        <h2>FIGHTCORE</h2>
      </div>
      <div class="nav-links">
        <RouterLink to="/">Inicio</RouterLink>
        <RouterLink to="/registro">Registro</RouterLink>
        <RouterLink to="/emparejamiento">Emparejamiento</RouterLink>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  z-index: 100;
  margin: 0;
}

.navbar-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem 2rem;
  margin: 0;
}

.nav-brand {
  display: flex;
  align-items: center;
}

.nav-brand h2 {
  color: #ff0000;
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  text-transform: uppercase;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-links a {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  padding: 0.5rem 1rem;
  transition: all 0.3s ease;
  position: relative;
  font-family: 'Saira Condensed', 'Oswald', sans-serif;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background-color: #ff0000;
  transition: width 0.3s ease;
}

.nav-links a:hover::after {
  width: 80%;
}

.nav-links a:hover {
  color: #ff0000;
}

.nav-links a.router-link-active {
  color: #ff0000;
}

.nav-links a.router-link-active::after {
  width: 80%;
  background-color: #ff0000;
}

@media (max-width: 768px) {
  .navbar-container {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }
  
  .nav-brand h2 {
    font-size: 1.2rem;
  }
  
  .nav-links {
    gap: 1rem;
  }
  
  .nav-links a {
    font-size: 0.9rem;
    padding: 0.3rem 0.5rem;
  }
}
</style>
