<script setup>
import { RouterLink } from 'vue-router'
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-section">
        <h3>FIGHTCORE</h3>
        <p>Sistema de Emparejamiento de Combates</p>
      </div>
      
      <div class="footer-section">
        <h4>Navegación</h4>
        <div class="footer-links">
          <RouterLink to="/">Inicio</RouterLink>
          <RouterLink to="/registro">Registro</RouterLink>
          <RouterLink to="/emparejamiento">Emparejamiento</RouterLink>
        </div>
      </div>
      
      <div class="footer-section">
        <h4>Información</h4>
        <p>contacto@fightcore.com</p>
      </div>
    </div>
    
    <div class="footer-bottom">
      <p>&copy; {{ currentYear }} FightCore. Todos los derechos reservados.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  background: rgba(0, 0, 0, 1);
  border-top: 3px solid #ff0000;
  color: #fff;
  padding: 2rem 0 1rem;
  margin-top: auto;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.8);
  z-index: 10;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 1.5rem;
}

.footer-section h3 {
  color: #ff0000;
  font-size: 1.8rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 0.5rem;
  font-family: 'Rajdhani', sans-serif;
  font-style: italic;
  text-transform: uppercase;
}

.footer-section h4 {
  color: #ff0000;
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 0.8rem;
  font-family: 'Rajdhani', sans-serif;
  font-style: italic;
  text-transform: uppercase;
}

.footer-section p {
  color: #ccc;
  font-size: 0.9rem;
  line-height: 1.6;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer-links a {
  color: #ccc;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  width: fit-content;
}

.footer-links a:hover {
  color: #ff0000;
  padding-left: 5px;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 1rem;
  text-align: center;
}

.footer-bottom p {
  color: #888;
  font-size: 0.85rem;
}

@media (max-width: 768px) {
  .footer-container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 1.5rem;
  }
  
  .footer-links {
    align-items: center;
  }
  
  .footer-links a:hover {
    padding-left: 0;
  }
}
</style>
