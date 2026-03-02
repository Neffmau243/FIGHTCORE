<script setup lang="ts">
import { computed, ref } from 'vue'
import { useBoxeadoresStore } from '@/stores/boxeadores'
import { emparejarBoxeadores } from '@/utils/emparejamiento'
import { generarPDFCombates } from '@/utils/pdfGenerator'

const store = useBoxeadoresStore()
const combatesAutorizados = ref<Set<string>>(new Set())

const resultado = computed(() => {
  try {
    return emparejarBoxeadores(store.boxeadores)
  } catch (error) {
    console.error('Error al emparejar:', error)
    return { emparejamientos: [], sinPareja: [] }
  }
})

const emparejamientos = computed(() => resultado.value.emparejamientos || [])
const sinPareja = computed(() => resultado.value.sinPareja || [])

const toggleAutorizacion = (matchId: string): void => {
  if (combatesAutorizados.value.has(matchId)) {
    // Desautorizar
    combatesAutorizados.value.delete(matchId)
  } else {
    // Autorizar
    combatesAutorizados.value.add(matchId)
  }
  // Forzar actualización reactiva
  combatesAutorizados.value = new Set(combatesAutorizados.value)
}

const estaAutorizado = (matchId: string): boolean => {
  return combatesAutorizados.value.has(matchId)
}

const generarPDF = (): void => {
  generarPDFCombates(emparejamientos.value, combatesAutorizados.value)
}
</script>

<template>
  <div class="emparejamiento-view">
    <div class="container">
      <h1>EMPAREJAMIENTOS</h1>

      <!-- Debug info -->
      <div v-if="store.boxeadores.length > 0" class="debug-info">
        <p style="color: rgba(255,255,255,0.6); font-size: 0.85rem; margin-bottom: 1rem;">
          Total boxeadores: {{ store.boxeadores.length }} | 
          Emparejamientos: {{ emparejamientos.length }} | 
          Sin pareja: {{ sinPareja.length }}
        </p>
      </div>

      <!-- Sin boxeadores -->
      <div v-if="store.boxeadores.length === 0" class="empty-state">
        <p>No hay peleadores registrados</p>
        <router-link to="/registro" class="btn-registro">
          IR A REGISTRO
        </router-link>
      </div>

      <!-- Con emparejamientos -->
      <div v-else>
        <!-- Emparejamientos exitosos -->
        <div v-if="emparejamientos.length > 0" class="emparejamientos-section">
          <h2>COMBATES ({{ emparejamientos.length }})</h2>
          
          <div class="matches-grid">
            <div 
              v-for="match in emparejamientos" 
              :key="match.id"
              class="match-card"
            >
              <div class="match-header">
                <span class="match-number">COMBATE #{{ match.id.split('-')[1] }}</span>
                <div class="header-right">
                  <span class="weight-diff">Δ {{ match.diferenciaPeso }}kg</span>
                  <button 
                    @click="toggleAutorizacion(match.id)"
                    :class="['btn-autorizar', { 'autorizado': estaAutorizado(match.id) }]"
                  >
                    {{ estaAutorizado(match.id) ? '✓ AUTORIZADO' : 'AUTORIZAR' }}
                  </button>
                </div>
              </div>

              <div class="versus-container">
                <!-- Boxeador 1 - Esquina Azul -->
                <div class="fighter blue-corner">
                  <div class="corner-badge">ESQUINA AZUL</div>
                  <div class="fighter-name">{{ match.boxeador1.nombre }}</div>
                  <div class="fighter-stats">
                    <div class="stat">
                      <span class="stat-label">Peso:</span>
                      <span class="stat-value">{{ match.boxeador1.peso }}kg</span>
                    </div>
                    <div class="stat">
                      <span class="stat-label">Nivel:</span>
                      <span class="stat-value">{{ match.boxeador1.nivelEntrenamiento }}</span>
                    </div>
                    <div class="stat">
                      <span class="stat-label">Club:</span>
                      <span class="stat-value">{{ match.boxeador1.club }}</span>
                    </div>
                  </div>
                </div>

                <!-- VS -->
                <div class="vs-badge">VS</div>

                <!-- Boxeador 2 - Esquina Roja -->
                <div class="fighter red-corner">
                  <div class="corner-badge">ESQUINA ROJA</div>
                  <div class="fighter-name">{{ match.boxeador2.nombre }}</div>
                  <div class="fighter-stats">
                    <div class="stat">
                      <span class="stat-label">Peso:</span>
                      <span class="stat-value">{{ match.boxeador2.peso }}kg</span>
                    </div>
                    <div class="stat">
                      <span class="stat-label">Nivel:</span>
                      <span class="stat-value">{{ match.boxeador2.nivelEntrenamiento }}</span>
                    </div>
                    <div class="stat">
                      <span class="stat-label">Club:</span>
                      <span class="stat-value">{{ match.boxeador2.club }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sin pareja -->
        <div v-if="sinPareja.length > 0" class="sin-pareja-section">
          <h2>SIN PAREJA ({{ sinPareja.length }})</h2>
          <div class="sin-pareja-grid">
            <div 
              v-for="boxeador in sinPareja" 
              :key="boxeador.id"
              class="sin-pareja-card"
            >
              <div class="fighter-name">{{ boxeador.nombre }}</div>
              <div class="fighter-info">
                <span>{{ boxeador.peso }}kg</span>
                <span>•</span>
                <span>{{ boxeador.nivelEntrenamiento }}</span>
                <span>•</span>
                <span>{{ boxeador.club }}</span>
              </div>
            </div>
          </div>
          <p class="sin-pareja-note">
            No se encontró pareja compatible (mismo nivel, diferente club, peso similar ±5kg)
          </p>
        </div>

        <!-- Botones de acción -->
        <div class="actions">
          <router-link to="/registro" class="btn-secondary">
            ← VOLVER A REGISTRO
          </router-link>
        </div>

        <!-- Botón de PDF al final -->
        <div v-if="combatesAutorizados.size > 0" class="pdf-section">
          <div class="pdf-divider"></div>
          <button @click="generarPDF" class="btn-pdf">
            <span class="pdf-text">
              <span class="pdf-title">GENERAR DOCUMENTO PDF</span>
              <span class="pdf-subtitle">{{ combatesAutorizados.size }} combate{{ combatesAutorizados.size > 1 ? 's' : '' }} autorizado{{ combatesAutorizados.size > 1 ? 's' : '' }}</span>
            </span>
            <span class="pdf-arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.emparejamiento-view {
  min-height: 100vh;
  padding: 7rem 2rem 4rem;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  color: rgba(255, 255, 255, 0.95);
  font-size: 2.8rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 3rem;
  letter-spacing: 8px;
  font-family: 'Saira Condensed', sans-serif;
}

h2 {
  color: rgba(255, 0, 0, 0.9);
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  letter-spacing: 3px;
  font-family: 'Saira Condensed', sans-serif;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  backdrop-filter: blur(10px);
}

.empty-state p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.btn-registro {
  display: inline-block;
  padding: 0.8rem 2rem;
  background: rgba(255, 0, 0, 0.8);
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 600;
  letter-spacing: 2px;
  transition: all 0.3s ease;
}

.btn-registro:hover {
  background: rgba(255, 0, 0, 1);
  transform: translateY(-2px);
}

/* Emparejamientos Section */
.emparejamientos-section {
  margin-bottom: 3rem;
}

.matches-grid {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.match-card {
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.match-card:hover {
  border-color: rgba(255, 0, 0, 0.3);
  transform: translateY(-2px);
}

.match-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.match-number {
  color: rgba(255, 0, 0, 0.9);
  font-weight: 700;
  letter-spacing: 2px;
  font-size: 0.9rem;
}

.weight-diff {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.85rem;
  letter-spacing: 1px;
}

.btn-autorizar {
  padding: 0.5rem 1rem;
  background: rgba(0, 200, 0, 0.2);
  color: rgba(0, 255, 0, 0.9);
  border: 1px solid rgba(0, 200, 0, 0.4);
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-autorizar:hover {
  background: rgba(0, 200, 0, 0.3);
  border-color: rgba(0, 255, 0, 0.6);
  transform: translateY(-1px);
}

.btn-autorizar.autorizado {
  background: rgba(0, 200, 0, 0.4);
  color: rgba(0, 255, 0, 1);
  border-color: rgba(0, 255, 0, 0.6);
  box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

.btn-autorizar.autorizado:hover {
  background: rgba(200, 0, 0, 0.3);
  color: rgba(255, 100, 100, 0.9);
  border-color: rgba(255, 0, 0, 0.5);
  box-shadow: 0 0 10px rgba(255, 0, 0, 0.3);
}

.versus-container {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 2rem;
  align-items: center;
}

.fighter {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  padding: 1rem;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.blue-corner {
  background: rgba(0, 100, 255, 0.1);
  border: 1px solid rgba(0, 100, 255, 0.3);
}

.red-corner {
  background: rgba(255, 0, 0, 0.1);
  border: 1px solid rgba(255, 0, 0, 0.3);
}

.corner-badge {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 0.5rem;
  padding: 0.3rem 0.6rem;
  border-radius: 3px;
  width: fit-content;
}

.blue-corner .corner-badge {
  background: rgba(0, 100, 255, 0.2);
  color: rgba(100, 150, 255, 0.95);
  border: 1px solid rgba(0, 100, 255, 0.4);
}

.red-corner .corner-badge {
  background: rgba(255, 0, 0, 0.2);
  color: rgba(255, 100, 100, 0.95);
  border: 1px solid rgba(255, 0, 0, 0.4);
}

.fighter-name {
  color: rgba(255, 255, 255, 0.95);
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 1px;
}

.fighter-stats {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.stat {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.stat-label {
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.85rem;
  letter-spacing: 1px;
}

.stat-value {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
}

.vs-badge {
  background: rgba(255, 0, 0, 0.2);
  color: rgba(255, 0, 0, 0.9);
  border: 1px solid rgba(255, 0, 0, 0.3);
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-weight: 700;
  font-size: 1.2rem;
  letter-spacing: 2px;
  text-align: center;
}

/* Sin Pareja Section */
.sin-pareja-section {
  margin-bottom: 3rem;
}

.sin-pareja-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
}

.sin-pareja-card {
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  padding: 1rem;
  backdrop-filter: blur(10px);
}

.sin-pareja-card .fighter-name {
  color: rgba(255, 255, 255, 0.9);
  font-weight: 600;
  margin-bottom: 0.5rem;
  letter-spacing: 1px;
}

.fighter-info {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.85rem;
  display: flex;
  gap: 0.5rem;
  letter-spacing: 0.5px;
}

.sin-pareja-note {
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.85rem;
  font-style: italic;
  text-align: center;
  margin-top: 1rem;
}

/* Actions */
.actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 3rem;
  flex-wrap: wrap;
}

.btn-primary,
.btn-secondary {
  padding: 0.8rem 2rem;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 600;
  letter-spacing: 2px;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.btn-primary {
  background: rgba(255, 0, 0, 0.8);
  color: white;
  border: 1px solid rgba(255, 0, 0, 0.8);
}

.btn-primary:hover {
  background: rgba(255, 0, 0, 1);
  transform: translateY(-2px);
}

.btn-secondary {
  background: rgba(0, 0, 0, 0.4);
  color: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-secondary:hover {
  background: rgba(0, 0, 0, 0.6);
  border-color: rgba(255, 255, 255, 0.4);
  transform: translateY(-2px);
}

/* PDF Section */
.pdf-section {
  margin-top: 4rem;
  padding-top: 3rem;
}

.pdf-divider {
  height: 1px;
  background: linear-gradient(90deg, 
    rgba(255, 255, 255, 0) 0%, 
    rgba(255, 0, 0, 0.3) 50%, 
    rgba(255, 255, 255, 0) 100%);
  margin-bottom: 2rem;
}

.btn-pdf {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  padding: 1.5rem 2rem;
  background: rgba(255, 0, 0, 0.15);
  border: 1px solid rgba(255, 0, 0, 0.3);
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  cursor: pointer;
  font-family: 'Saira Condensed', 'Oswald', sans-serif;
}

.btn-pdf:hover {
  background: rgba(255, 0, 0, 0.25);
  border-color: rgba(255, 0, 0, 0.5);
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(255, 0, 0, 0.3);
}

.pdf-icon {
  font-size: 2.5rem;
  filter: grayscale(1) brightness(1.5);
}

.pdf-text {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1;
}

.pdf-title {
  color: rgba(255, 255, 255, 0.95);
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 2px;
}

.pdf-subtitle {
  color: rgba(255, 0, 0, 0.8);
  font-size: 0.85rem;
  letter-spacing: 1px;
}

.pdf-arrow {
  color: rgba(255, 0, 0, 0.9);
  font-size: 1.5rem;
  font-weight: 700;
  transition: transform 0.3s ease;
}

.btn-pdf:hover .pdf-arrow {
  transform: translateX(5px);
}

/* Responsive */
@media (max-width: 768px) {
  .versus-container {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .vs-badge {
    width: fit-content;
    margin: 0 auto;
  }

  h1 {
    font-size: 2rem;
    letter-spacing: 4px;
  }

  .sin-pareja-grid {
    grid-template-columns: 1fr;
  }
}
</style>
