<script setup lang="ts">
import { ref } from 'vue'
import { useBoxeadoresStore } from '@/stores/boxeadores'
import type { FormularioBoxeador } from '@/types'
import { LIMITES_PESO, NIVELES_ENTRENAMIENTO, GENEROS, DURACION_MENSAJE_EXITO } from '@/constants'

const store = useBoxeadoresStore()

const form = ref<FormularioBoxeador>({
  nombre: '',
  peso: '',
  genero: '',
  nivelEntrenamiento: '',
  club: ''
})

const mensajeExito = ref('')
const mostrarMensaje = ref(false)

const agregarBoxeador = () => {
  if (form.value.nombre && form.value.peso && form.value.genero && form.value.nivelEntrenamiento && form.value.club) {
    const resultado = store.agregarBoxeador({
      nombre: form.value.nombre,
      peso: Number(form.value.peso),
      genero: form.value.genero as any,
      nivelEntrenamiento: form.value.nivelEntrenamiento as any,
      club: form.value.club
    })
    
    if (resultado) {
      // Mostrar mensaje de éxito
      mensajeExito.value = `${form.value.nombre} agregado exitosamente`
      mostrarMensaje.value = true
      
      // Ocultar mensaje después de DURACION_MENSAJE_EXITO
      setTimeout(() => {
        mostrarMensaje.value = false
      }, DURACION_MENSAJE_EXITO)
      
      // Limpiar formulario
      form.value = {
        nombre: '',
        peso: '',
        genero: '',
        nivelEntrenamiento: '',
        club: ''
      }
    } else {
      alert('Error al agregar el boxeador. Por favor, intenta nuevamente.')
    }
  }
}

const eliminarBoxeador = (id: number) => {
  const exito = store.eliminarBoxeador(id)
  if (!exito) {
    alert('Error al eliminar el boxeador. Por favor, intenta nuevamente.')
  }
}
</script>

<template>
  <div class="registro-view">
    <div class="container">
      <h1>REGISTRO DE Peleadores</h1>
      
      <!-- Mensaje de éxito -->
      <transition name="fade">
        <div v-if="mostrarMensaje" class="alert-success">
          ✓ {{ mensajeExito }}
        </div>
      </transition>
      
      <div class="form-container">
        <form @submit.prevent="agregarBoxeador" class="boxeador-form">
          <div class="form-grid">
            <div class="form-group">
              <label for="nombre">NOMBRE COMPLETO</label>
              <input 
                type="text" 
                id="nombre"
                v-model="form.nombre"
                placeholder="Ej: Mike Tyson"
                required
              />
            </div>

            <div class="form-group">
              <label for="peso">PESO (KG)</label>
              <input 
                type="number" 
                id="peso"
                v-model="form.peso"
                placeholder="Ej: 75"
                :min="LIMITES_PESO.MIN"
                :max="LIMITES_PESO.MAX"
                step="0.1"
                required
              />
            </div>

            <div class="form-group">
              <label for="genero">GÉNERO</label>
              <select 
                id="genero"
                v-model="form.genero"
                required
              >
                <option value="" disabled>Seleccionar género</option>
                <option v-for="genero in GENEROS" :key="genero" :value="genero">{{ genero }}</option>
              </select>
            </div>

            <div class="form-group">
              <label for="nivel">NIVEL DE ENTRENAMIENTO</label>
              <select 
                id="nivel"
                v-model="form.nivelEntrenamiento"
                required
              >
                <option value="" disabled>Seleccionar nivel</option>
                <option v-for="nivel in NIVELES_ENTRENAMIENTO" :key="nivel" :value="nivel">{{ nivel }}</option>
              </select>
            </div>

            <div class="form-group">
              <label for="club">CLUB</label>
              <input 
                type="text" 
                id="club"
                v-model="form.club"
                placeholder="Ej: Wild Card Boxing"
                required
              />
            </div>
          </div>

          <button type="submit" class="btn-submit">
            AGREGAR BOXEADOR
          </button>
        </form>
      </div>

      <!-- Lista de boxeadores -->
      <div v-if="store.boxeadores.length > 0" class="boxeadores-list">
        <h2>BOXEADORES REGISTRADOS ({{ store.boxeadores.length }})</h2>
        
        <div class="boxeadores-grid">
          <div 
            v-for="boxeador in store.boxeadores" 
            :key="boxeador.id"
            class="boxeador-card"
          >
            <div class="card-header">
              <h3>{{ boxeador.nombre }}</h3>
              <button 
                @click="eliminarBoxeador(boxeador.id)"
                class="btn-delete"
                title="Eliminar"
              >
                ✕
              </button>
            </div>
            <div class="card-body">
              <div class="info-item">
                <span class="label">Peso:</span>
                <span class="value">{{ boxeador.peso }} kg</span>
              </div>
              <div class="info-item">
                <span class="label">Género:</span>
                <span class="value">{{ boxeador.genero }}</span>
              </div>
              <div class="info-item">
                <span class="label">Nivel:</span>
                <span class="value">{{ boxeador.nivelEntrenamiento }}</span>
              </div>
              <div class="info-item">
                <span class="label">Club:</span>
                <span class="value">{{ boxeador.club }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="actions">
          <router-link to="/emparejamiento" class="btn-continuar">
            CONTINUAR A EMPAREJAMIENTO →
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.registro-view {
  min-height: 100vh;
  padding: 7rem 2rem 4rem;
  font-family: 'Saira Condensed', 'Oswald', sans-serif;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  color: #fff;
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 3rem;
  letter-spacing: 8px;
  text-transform: uppercase;
}

h2 {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 2rem;
  letter-spacing: 3px;
  text-transform: uppercase;
}

/* Formulario */
.form-container {
  max-width: 550px;
  margin: 0 auto 4rem;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.form-grid {
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  margin-bottom: 1.8rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

label {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

input,
select {
  padding: 0.85rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  color: #fff;
  font-size: 0.95rem;
  font-family: 'Oswald', sans-serif;
  transition: all 0.2s ease;
}

input:focus,
select:focus {
  outline: none;
  border-color: rgba(255, 0, 0, 0.5);
  background: rgba(255, 255, 255, 0.04);
}

input::placeholder {
  color: rgba(255, 255, 255, 0.3);
}

select option {
  background: #000;
  color: #fff;
}

.btn-submit {
  width: 100%;
  padding: 0.9rem;
  background: rgba(255, 0, 0, 0.9);
  border: none;
  border-radius: 4px;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 700;
  font-family: 'Saira Condensed', sans-serif;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-submit:hover {
  background: #ff0000;
  transform: translateY(-1px);
}

/* Lista de boxeadores */
.boxeadores-list {
  margin-top: 4rem;
  max-width: 850px;
  margin-left: auto;
  margin-right: auto;
}

.boxeadores-grid {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-bottom: 2rem;
}

.boxeador-card {
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 5px;
  padding: 1.3rem;
  transition: all 0.2s ease;
}

.boxeador-card:hover {
  border-color: rgba(255, 255, 255, 0.12);
  background: rgba(0, 0, 0, 0.5);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.card-header h3 {
  color: #fff;
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin: 0;
}

.btn-delete {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.5);
  width: 26px;
  height: 26px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.btn-delete:hover {
  background: rgba(255, 0, 0, 0.1);
  border-color: rgba(255, 0, 0, 0.4);
  color: rgba(255, 0, 0, 0.8);
}

.card-body {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1rem;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.info-item .label {
  color: rgba(255, 255, 255, 0.4);
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.info-item .value {
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.95rem;
  font-weight: 500;
}

/* Acciones */
.actions {
  display: flex;
  justify-content: center;
  margin-top: 2rem;
}

.btn-continuar {
  padding: 0.85rem 2rem;
  background: rgba(255, 0, 0, 0.9);
  border: none;
  border-radius: 4px;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 700;
  font-family: 'Saira Condensed', sans-serif;
  letter-spacing: 2px;
  text-decoration: none;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-block;
}

.btn-continuar:hover {
  background: #ff0000;
  transform: translateY(-1px);
}

/* Responsive */
@media (max-width: 768px) {
  h1 {
    font-size: 1.5rem;
    letter-spacing: 5px;
  }
  
  .form-container {
    padding: 1.5rem;
  }
  
  .card-body {
    grid-template-columns: 1fr;
  }
}

/* Alerta de éxito */
.alert-success {
  position: fixed;
  top: 6rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 0, 0.3);
  border-radius: 6px;
  padding: 1rem 2rem;
  color: rgba(0, 255, 0, 0.9);
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 1px;
  z-index: 1000;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

/* Animación de fade */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
