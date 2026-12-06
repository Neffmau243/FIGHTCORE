<script setup lang="ts">
import { RouterLink } from 'vue-router'
defineOptions({ name: 'AppNavbar' })
</script>

<template>
  <header class="header">
    <div class="navbar wrap">
      <RouterLink to="/" class="brand" aria-label="FightCore, inicio"
        >FIGHT<span>CORE</span><span class="brand-dot" aria-hidden="true"></span
      ></RouterLink>
      <nav class="nav-links" aria-label="Navegación principal">
        <RouterLink to="/" exact-active-class="is-active">Inicio</RouterLink>
        <RouterLink to="/registro" exact-active-class="is-active">Registro</RouterLink>
        <RouterLink to="/emparejamiento" exact-active-class="is-active">Emparejamiento</RouterLink>
      </nav>
      <span class="header-detail">Gestión de combates</span>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: rgba(16, 17, 18, 0.82);
  border-bottom: 1px solid var(--border);
}
.navbar {
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}
.brand {
  display: inline-flex;
  align-items: center;
  font-family: var(--display);
  font-size: 30px;
  font-style: italic;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.01em;
}
.brand > span:first-child {
  color: var(--brand-red);
}
.brand-dot {
  width: 6px;
  height: 6px;
  background: var(--accent);
  margin: 14px 0 0 5px;
}
.nav-links {
  display: flex;
  align-self: stretch;
  gap: 32px;
}
.nav-links a {
  position: relative;
  display: flex;
  align-items: center;
  color: var(--muted);
  font-family: var(--display);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition: color 160ms ease;
}
.nav-links a::after {
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--accent);
  content: '';
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 160ms var(--ease-out);
}
.nav-links .is-active {
  color: var(--accent-text);
}
.nav-links .is-active::after {
  transform: scaleX(1);
}
.header-detail {
  color: var(--muted);
  font-size: 12px;
}
@media (hover: hover) and (pointer: fine) {
  .nav-links a:hover {
    color: var(--text);
  }
  .nav-links a:hover::after {
    transform: scaleX(1);
  }
}
@media (max-width: 1000px) {
  .header-detail {
    display: none;
  }
}
@media (max-width: 600px) {
  .navbar {
    flex-wrap: wrap;
    gap: 0;
    padding-top: 20px;
  }
  .brand {
    font-size: 28px;
  }
  .nav-links {
    width: 100%;
    gap: 24px;
    margin-top: 12px;
  }
  .nav-links a {
    min-height: 48px;
    font-size: 16px;
  }
}
@media (max-width: 360px) {
  .nav-links {
    justify-content: space-between;
    gap: 12px;
  }
  .nav-links a {
    font-size: 15px;
  }
}
</style>
