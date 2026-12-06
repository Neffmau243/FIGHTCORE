<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useBoxeadoresStore } from '@/stores/boxeadores'
import { emparejarBoxeadores } from '@/utils/emparejamiento'
import { generarPDFCombates } from '@/utils/pdfGenerator'
import { MAX_DIFERENCIA_PESO } from '@/constants'

const store = useBoxeadoresStore()
const combatesAutorizados = ref(new Set<string>())
const resultado = computed(() => {
  try {
    return { ...emparejarBoxeadores(store.boxeadores), error: '' }
  } catch {
    return {
      emparejamientos: [],
      sinPareja: [],
      error:
        'No se pudieron calcular los cruces. Revisa los datos de los peleadores en el registro.',
    }
  }
})
const emparejamientos = computed(() => resultado.value.emparejamientos)
const sinPareja = computed(() => resultado.value.sinPareja)

function toggleAutorizacion(matchId: string) {
  if (combatesAutorizados.value.has(matchId)) combatesAutorizados.value.delete(matchId)
  else combatesAutorizados.value.add(matchId)
}

function generarPDF() {
  generarPDFCombates(emparejamientos.value, combatesAutorizados.value)
}
</script>

<template>
  <div class="page wrap">
    <div class="page-header">
      <div>
        <h1 class="page-title">Emparejamientos</h1>
        <p class="page-description">
          Revisa los cruces, autoriza los combates y prepara tu cartelera.
        </p>
      </div>
      <RouterLink to="/registro" class="button button--secondary button--small"
        ><svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" /></svg
        >Agregar peleadores</RouterLink
      >
    </div>
    <div class="criteria">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <path d="m12 3 8 3v6c0 4-5 8-8 10-3-2-8-6-8-10V6l8-3Z" />
        <path d="m8 12 3 3 5-6" />
      </svg>
      <p>
        Los cruces consideran el mismo género, niveles compatibles, clubes diferentes y un máximo de
        {{ MAX_DIFERENCIA_PESO }} kg de diferencia.
      </p>
    </div>
    <p v-if="resultado.error" class="notice notice--error" role="alert">{{ resultado.error }}</p>
    <div v-if="!store.boxeadores.length" class="empty-state matches-empty">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.3"
        aria-hidden="true"
      >
        <path d="M4 4h6v6H4zM14 14h6v6h-6zM14 4h6v6h-6zM4 14h6v6H4z" />
      </svg>
      <h2>Tu próxima cartelera empieza aquí</h2>
      <p>Agrega al menos dos peleadores para encontrar los primeros combates compatibles.</p>
      <RouterLink to="/registro" class="button"
        >Registrar peleadores<svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          aria-hidden="true"
        >
          <path d="M4 12h15M13 5l7 7-7 7" /></svg
      ></RouterLink>
    </div>
    <template v-else>
      <div class="match-toolbar">
        <p>
          <strong>{{ emparejamientos.length }}</strong> combate{{
            emparejamientos.length === 1 ? '' : 's'
          }}
          compatible{{ emparejamientos.length === 1 ? '' : 's'
          }}<span class="toolbar-separator" aria-hidden="true">/</span
          >{{ store.boxeadores.length }} peleadores
        </p>
        <div class="export-actions">
          <span role="status"
            >{{ combatesAutorizados.size }} autorizado{{
              combatesAutorizados.size === 1 ? '' : 's'
            }}</span
          ><button
            type="button"
            class="button button--small"
            :disabled="!combatesAutorizados.size"
            @click="generarPDF"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              aria-hidden="true"
            >
              <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></svg
            >Exportar cartelera
          </button>
        </div>
      </div>
      <p v-if="!combatesAutorizados.size && emparejamientos.length" class="authorization-hint">
        Autoriza al menos un combate para incluirlo en el PDF.
      </p>
      <div v-if="emparejamientos.length" class="matches-grid">
        <article
          v-for="(match, index) in emparejamientos"
          :key="match.id"
          class="match-card"
          :class="{ 'is-authorized': combatesAutorizados.has(match.id) }"
          :aria-labelledby="`title-${match.id}`"
        >
          <div class="match-header">
            <h2 :id="`title-${match.id}`" class="match-number">
              Combate {{ String(index + 1).padStart(2, '0') }}
            </h2>
            <span class="weight-diff">{{ match.diferenciaPeso }} kg de diferencia</span
            ><button
              type="button"
              class="authorize-button"
              :aria-pressed="combatesAutorizados.has(match.id)"
              :aria-label="`${combatesAutorizados.has(match.id) ? 'Revocar autorización del' : 'Autorizar'} combate ${index + 1}`"
              @click="toggleAutorizacion(match.id)"
            >
              <svg
                v-if="combatesAutorizados.has(match.id)"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                aria-hidden="true"
              >
                <path d="m5 12 4 4L19 6" /></svg
              >{{ combatesAutorizados.has(match.id) ? 'Autorizado' : 'Autorizar combate' }}
            </button>
          </div>
          <div class="versus-container">
            <div class="fighter blue-corner">
              <span class="corner-label">Esquina azul</span>
              <h3 class="fighter-name">{{ match.boxeador1.nombre }}</h3>
              <p class="fighter-club">{{ match.boxeador1.club }}</p>
              <dl class="fighter-stats">
                <div>
                  <dt>Peso</dt>
                  <dd>{{ match.boxeador1.peso }} <span>kg</span></dd>
                </div>
                <div>
                  <dt>Nivel</dt>
                  <dd>{{ match.boxeador1.nivelEntrenamiento }}</dd>
                </div>
                <div>
                  <dt>Género</dt>
                  <dd>{{ match.boxeador1.genero }}</dd>
                </div>
              </dl>
            </div>
            <span class="vs" aria-label="contra">VS</span>
            <div class="fighter red-corner">
              <span class="corner-label">Esquina roja</span>
              <h3 class="fighter-name">{{ match.boxeador2.nombre }}</h3>
              <p class="fighter-club">{{ match.boxeador2.club }}</p>
              <dl class="fighter-stats">
                <div>
                  <dt>Peso</dt>
                  <dd>{{ match.boxeador2.peso }} <span>kg</span></dd>
                </div>
                <div>
                  <dt>Nivel</dt>
                  <dd>{{ match.boxeador2.nivelEntrenamiento }}</dd>
                </div>
                <div>
                  <dt>Género</dt>
                  <dd>{{ match.boxeador2.genero }}</dd>
                </div>
              </dl>
            </div>
          </div>
        </article>
      </div>
      <div v-else class="empty-state no-matches">
        <h2>Aún no hay cruces compatibles</h2>
        <p>
          Agrega más peleadores o revisa los datos del registro. Los criterios de emparejamiento se
          mantienen.
        </p>
        <RouterLink to="/registro" class="button button--secondary">Revisar registro</RouterLink>
      </div>
      <section v-if="sinPareja.length" class="unmatched" aria-labelledby="unmatched-title">
        <div class="section-heading">
          <h2 id="unmatched-title" class="section-title">Peleadores sin pareja</h2>
          <span class="count">{{ sinPareja.length }}</span>
        </div>
        <p class="unmatched-description">
          No se encontró un rival compatible para estos peleadores.
        </p>
        <ul class="unmatched-list">
          <li v-for="boxeador in sinPareja" :key="boxeador.id">
            <div>
              <h3>{{ boxeador.nombre }}</h3>
              <p>{{ boxeador.club }}</p>
            </div>
            <span>{{ boxeador.peso }} kg</span><span>{{ boxeador.nivelEntrenamiento }}</span
            ><span>{{ boxeador.genero }}</span>
          </li>
        </ul>
      </section>
    </template>
  </div>
</template>

<style scoped>
.criteria {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0;
  margin-bottom: 32px;
  color: var(--muted);
  font-size: 13px;
}
.criteria svg {
  width: 22px;
  height: 22px;
  color: #c5c7ca;
}
.matches-empty {
  min-height: 380px;
}
.match-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-block: 0 24px;
}
.match-toolbar p {
  color: var(--muted);
  font-size: 14px;
}
.match-toolbar strong {
  color: var(--text);
  font-weight: 600;
}
.toolbar-separator {
  margin-inline: 16px;
  color: #727478;
}
.export-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}
.export-actions > span {
  font-size: 13px;
  color: var(--muted);
}
.authorization-hint {
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 24px;
}
.matches-grid {
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.match-card {
  overflow: hidden;
}
.match-card.is-authorized .match-header {
  border-color: #64876d;
}
.match-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 16px 24px;
  border-block: 1px solid var(--border);
  background: var(--surface);
}
.match-number {
  font-size: 14px;
  font-weight: 600;
}
.weight-diff {
  margin-right: auto;
  font-size: 12px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.authorize-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 44px;
  min-width: 160px;
  padding: 10px 16px;
  border: 1px solid #65676b;
  border-radius: var(--radius-control);
  background: transparent;
  color: var(--text);
  font-size: 13px;
  font-weight: 500;
  transition:
    background-color 160ms ease,
    transform 160ms var(--ease-out);
}
.authorize-button svg {
  width: 16px;
  height: 16px;
}
.authorize-button[aria-pressed='true'] {
  border-color: #64876d;
  background: #223628;
  color: var(--success);
}
.authorize-button:active {
  transform: scale(0.98);
}
.versus-container {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.fighter {
  min-width: 0;
  padding: 28px 32px 32px;
}
.blue-corner {
  background: #19202a;
}
.red-corner {
  background: #281c1f;
}
.corner-label {
  display: inline-block;
  font-size: 12px;
  color: var(--blue);
  margin-bottom: 12px;
}
.red-corner .corner-label {
  color: #ffa29b;
}
.fighter-name {
  font-family: var(--display);
  font-size: 30px;
  font-weight: 800;
  line-height: 1;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.fighter-club {
  color: #b6b8bd;
  font-size: 13px;
  margin-top: 6px;
  overflow-wrap: anywhere;
}
.fighter-stats {
  display: grid;
  grid-template-columns: 0.8fr 1.1fr 1fr;
  gap: 16px;
  margin: 24px 0 0;
}
.fighter-stats dt {
  color: #b6b8bd;
  font-size: 12px;
  margin-bottom: 4px;
}
.fighter-stats dd {
  margin: 0;
  color: var(--text);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.fighter-stats dd span {
  color: #b6b8bd;
}
.vs {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 6px 8px;
  background: var(--surface);
  border-radius: var(--radius-panel);
  color: var(--muted);
  font-family: var(--display);
  font-style: italic;
  font-weight: 800;
  font-size: 22px;
  line-height: 1;
}
.unmatched {
  margin-top: 48px;
}
.unmatched .section-heading {
  justify-content: flex-start;
  margin-bottom: 8px;
}
.unmatched-description {
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 24px;
}
.unmatched-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--border);
}
.unmatched-list li {
  display: grid;
  grid-template-columns: minmax(0, 2fr) 0.7fr 1fr 0.8fr;
  align-items: center;
  gap: 24px;
  padding-block: 20px;
  border-bottom: 1px solid var(--border);
}
.unmatched-list h3 {
  font-size: 14px;
  font-weight: 500;
  overflow-wrap: anywhere;
}
.unmatched-list p,
.unmatched-list li > span {
  font-size: 13px;
  color: var(--muted);
  overflow-wrap: anywhere;
}
.no-matches {
  min-height: 240px;
}
@media (hover: hover) and (pointer: fine) {
  .authorize-button:hover {
    background: #303236;
  }
  .authorize-button[aria-pressed='true']:hover {
    background: #2d4935;
  }
}
@media (max-width: 1000px) {
  .match-toolbar {
    align-items: flex-start;
    flex-direction: column;
    gap: 16px;
  }
  .fighter {
    padding: 24px;
  }
  .fighter-stats {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .fighter-stats > div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }
}
@media (max-width: 700px) {
  .criteria {
    align-items: flex-start;
  }
  .match-header {
    gap: 8px 12px;
    flex-wrap: wrap;
    padding: 16px 20px;
  }
  .authorize-button {
    width: 100%;
    margin-top: 8px;
  }
  .versus-container {
    grid-template-columns: 1fr;
  }
  .fighter {
    padding: 24px;
  }
  .fighter-name {
    font-size: 22px;
  }
  .fighter-stats {
    gap: 8px;
    margin-top: 20px;
  }
  .vs {
    position: relative;
    top: auto;
    left: auto;
    transform: none;
    width: fit-content;
    margin: -16px auto;
    z-index: 1;
  }
  .export-actions {
    width: 100%;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }
  .weight-diff {
    font-size: 11px;
    margin-left: auto;
    margin-right: 0;
  }
  .toolbar-separator {
    margin-inline: 8px;
  }
  .unmatched-list li {
    grid-template-columns: 1fr 1fr;
    gap: 8px 16px;
  }
  .unmatched-list li > div {
    grid-column: 1 / -1;
  }
}
</style>
