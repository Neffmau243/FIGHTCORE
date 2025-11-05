<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToRegistro = () => {
  router.push('/registro')
}
</script>

<template>
  <div class="home-container">
    <div class="content">
      <h1>BIENVENIDO A FIGHTCORE</h1>
      <p>Plataforma Profesional de Gestión de Combates</p>
      <button @click="goToRegistro">COMENZAR</button>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.content {
  position: relative;
  z-index: 3;
  text-align: center;
  padding: 2rem;
}

h1 {
  font-size: 4.5rem;
  color: #fff;
  margin-bottom: 1rem;
  font-weight: 700;
  letter-spacing: 4px;
  font-family: 'Rajdhani', sans-serif;
  font-style: italic;
  text-transform: uppercase;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
}

p {
  font-size: 1.3rem;
  color: #fff;
  margin-bottom: 2rem;
  letter-spacing: 2px;
  font-family: 'Rajdhani', sans-serif;
  font-style: italic;
  text-transform: uppercase;
}

button {
  padding: 1rem 3rem;
  font-size: 1.3rem;
  font-weight: 700;
  color: #fff;
  background-color: transparent;
  border: 2px solid #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Rajdhani', sans-serif;
  font-style: italic;
  text-transform: uppercase;
  letter-spacing: 2px;
}

button:hover {
  background-color: #fff;
  color: #000;
  transform: scale(1.05);
}

@media (max-width: 768px) {
  h1 {
    font-size: 2.5rem;
  }
  
  p {
    font-size: 1rem;
  }
}
</style>
