<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import { RouterLink } from 'vue-router'
import { useBoxeadoresStore } from '@/stores/boxeadores'
import type { Boxeador, FormularioBoxeador } from '@/types'
import { LIMITES_PESO, NIVELES_ENTRENAMIENTO, GENEROS } from '@/constants'

const store = useBoxeadoresStore()
const form = ref<FormularioBoxeador>({
  nombre: '',
  peso: '',
  genero: '',
  nivelEntrenamiento: '',
  club: '',
})
const mensaje = shallowRef('')
const error = shallowRef('')

function agregarBoxeador() {
  mensaje.value = ''
  error.value = ''
  const { nombre, peso, genero, nivelEntrenamiento, club } = form.value
  if (!nombre.trim() || !club.trim() || !genero || !nivelEntrenamiento) {
    error.value = 'Completa todos los datos. El nombre y el club no pueden contener solo espacios.'
    return
  }
  if (
    !Number.isFinite(Number(peso)) ||
    Number(peso) < LIMITES_PESO.MIN ||
    Number(peso) > LIMITES_PESO.MAX
  ) {
    error.value = `El peso debe estar entre ${LIMITES_PESO.MIN} y ${LIMITES_PESO.MAX} kg.`
    return
  }
  const resultado = store.agregarBoxeador({
    nombre,
    peso: Number(peso),
    genero,
    nivelEntrenamiento,
    club,
  })
  if (!resultado) {
    error.value =
      'No se pudo guardar el peleador. Revisa el almacenamiento de tu navegador e inténtalo de nuevo.'
    return
  }
  mensaje.value = `${resultado.nombre} se agregó al registro.`
  form.value = { nombre: '', peso: '', genero: '', nivelEntrenamiento: '', club: '' }
}

function eliminarBoxeador(boxeador: Boxeador) {
  if (
    !window.confirm(
      `¿Eliminar a ${boxeador.nombre} del registro? Esta acción no se puede deshacer.`,
    )
  )
    return
  mensaje.value = ''
  error.value = ''
  if (!store.eliminarBoxeador(boxeador.id)) {
    error.value = 'No se pudo eliminar el peleador. Inténtalo de nuevo.'
  } else {
    mensaje.value = `${boxeador.nombre} se eliminó del registro.`
  }
}
</script>

<template>
  <div class="page wrap">
    <div class="page-header">
      <div>
        <h1 class="page-title">Registro de peleadores</h1>
        <p class="page-description">Tu cartelera empieza con los datos de cada peleador.</p>
      </div>
      <RouterLink to="/emparejamiento" class="text-link"
        >Ver emparejamientos<svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          aria-hidden="true"
        >
          <path d="M4 12h15M13 5l7 7-7 7" /></svg
      ></RouterLink>
    </div>
    <div class="registration-layout">
      <section class="form-panel" aria-labelledby="form-title">
        <h2 id="form-title" class="section-title">Agregar peleador</h2>
        <p class="form-description">Todos los campos son obligatorios.</p>
        <div role="status" aria-live="polite">
          <p v-if="mensaje" class="notice">{{ mensaje }}</p>
        </div>
        <p v-if="error" class="notice notice--error" role="alert">{{ error }}</p>
        <form @submit.prevent="agregarBoxeador" class="boxeador-form">
          <div class="form-group">
            <label for="nombre">Nombre completo</label
            ><input
              id="nombre"
              v-model="form.nombre"
              type="text"
              placeholder="Ej. Carlos Mendoza"
              autocomplete="name"
              maxlength="120"
              required
            />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="peso">Peso <span>(kg)</span></label
              ><input
                id="peso"
                v-model="form.peso"
                type="number"
                inputmode="decimal"
                placeholder="75.0"
                :min="LIMITES_PESO.MIN"
                :max="LIMITES_PESO.MAX"
                step="0.1"
                aria-describedby="peso-hint"
                required
              /><span id="peso-hint" class="field-hint"
                >De {{ LIMITES_PESO.MIN }} a {{ LIMITES_PESO.MAX }} kg</span
              >
            </div>
            <div class="form-group">
              <label for="genero">Género</label
              ><select id="genero" v-model="form.genero" required>
                <option value="" disabled>Seleccionar</option>
                <option v-for="genero in GENEROS" :key="genero" :value="genero">
                  {{ genero }}
                </option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="nivel">Nivel de entrenamiento</label
            ><select id="nivel" v-model="form.nivelEntrenamiento" required>
              <option value="" disabled>Seleccionar nivel</option>
              <option v-for="nivel in NIVELES_ENTRENAMIENTO" :key="nivel" :value="nivel">
                {{ nivel }}
              </option>
            </select>
          </div>
          <div class="form-group">
            <label for="club">Club</label
            ><input
              id="club"
              v-model="form.club"
              type="text"
              placeholder="Ej. Equipo Central"
              autocomplete="organization"
              maxlength="120"
              required
            />
          </div>
          <button type="submit" class="button submit-button">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" /></svg
            >Agregar peleador
          </button>
        </form>
        <p class="storage-note">Los datos se guardan en este navegador.</p>
      </section>
      <section class="roster" aria-labelledby="roster-title">
        <div class="section-heading">
          <h2 id="roster-title" class="section-title">Peleadores registrados</h2>
          <span class="count" aria-label="Total de peleadores">{{ store.boxeadores.length }}</span>
        </div>
        <div v-if="!store.boxeadores.length" class="empty-state">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.3"
            aria-hidden="true"
          >
            <circle cx="9" cy="7" r="3" />
            <path d="M3 21v-3a6 6 0 0 1 12 0v3M17 4a3 3 0 0 1 0 6M21 21v-3a6 6 0 0 0-3-5" />
          </svg>
          <h3>El primer paso está en tu esquina</h3>
          <p>Completa el formulario para agregar a tu primer peleador. Tu equipo aparecerá aquí.</p>
        </div>
        <ul v-else class="roster-list">
          <li v-for="boxeador in store.boxeadores" :key="boxeador.id" class="boxeador-row">
            <div class="roster-identity">
              <div>
                <h3 class="boxeador-name">{{ boxeador.nombre }}</h3>
                <p class="boxeador-club">{{ boxeador.club }}</p>
              </div>
            </div>
            <dl class="roster-data">
              <div>
                <dt>Peso</dt>
                <dd>{{ boxeador.peso }} <span>kg</span></dd>
              </div>
              <div>
                <dt>Nivel</dt>
                <dd>{{ boxeador.nivelEntrenamiento }}</dd>
              </div>
              <div>
                <dt>Género</dt>
                <dd>{{ boxeador.genero }}</dd>
              </div>
            </dl>
            <button
              type="button"
              @click="eliminarBoxeador(boxeador)"
              class="delete-button"
              :aria-label="`Eliminar a ${boxeador.nombre}`"
              :title="`Eliminar a ${boxeador.nombre}`"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7" />
              </svg>
            </button>
          </li>
        </ul>
        <div class="roster-next">
          <p>
            {{
              store.boxeadores.length < 2
                ? 'Registra al menos dos peleadores para encontrar un combate.'
                : 'Tu equipo está listo. Revisa los cruces compatibles.'
            }}
          </p>
          <RouterLink
            v-if="store.boxeadores.length >= 2"
            to="/emparejamiento"
            class="button button--secondary"
            >Buscar emparejamientos<svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              aria-hidden="true"
            >
              <path d="M4 12h15M13 5l7 7-7 7" /></svg
          ></RouterLink>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.registration-layout {
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr);
  gap: 64px;
  align-items: start;
}
.form-panel {
  padding-top: 4px;
}
.form-description {
  margin-block: 6px 28px;
  color: var(--muted);
  font-size: 13px;
}
.boxeador-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.form-group label {
  color: var(--text);
  font-size: 13px;
  font-weight: 500;
}
.form-group label span {
  color: var(--muted);
}
.form-group input,
.form-group select {
  width: 100%;
  min-width: 0;
  height: 48px;
  padding: 10px 12px;
  border: 1px solid #55575b;
  border-radius: var(--radius-control);
  background: var(--surface);
  color: var(--text);
  font-size: 16px;
  transition: border-color 160ms ease;
}
.form-group select:has(option:checked[value='']) {
  color: #96989e;
}
.form-group input:focus,
.form-group select:focus {
  border-color: var(--accent-text);
}
.field-hint {
  color: var(--muted);
  font-size: 12px;
}
.submit-button {
  width: 100%;
  margin-top: 4px;
}
.storage-note {
  text-align: center;
  color: var(--muted);
  font-size: 12px;
  margin-top: 16px;
}
.roster {
  min-width: 0;
  padding-top: 4px;
}
.roster-list {
  padding: 0;
  margin: 0;
  list-style: none;
  border-top: 1px solid var(--border);
}
.boxeador-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 44px;
  column-gap: 16px;
  padding-block: 24px;
  border-bottom: 1px solid var(--border);
}
.roster-identity {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}
.roster-identity > div {
  min-width: 0;
}
.boxeador-name {
  font-size: 16px;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.boxeador-club {
  color: var(--muted);
  font-size: 13px;
  overflow-wrap: anywhere;
}
.roster-data {
  grid-row: 2;
  grid-column: 1;
  display: grid;
  grid-template-columns: 0.8fr 1.2fr 1fr;
  gap: 16px;
  margin: 16px 0 0;
}
.roster-data dt {
  color: var(--muted);
  font-size: 11px;
  margin-bottom: 2px;
}
.roster-data dd {
  margin: 0;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.roster-data dd span {
  color: var(--muted);
}
.delete-button {
  grid-column: 2;
  grid-row: 1;
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  padding: 10px;
  border: 1px solid transparent;
  border-radius: var(--radius-control);
  background: transparent;
  color: var(--muted);
  transition:
    background-color 160ms ease,
    color 160ms ease;
}
.delete-button svg {
  width: 18px;
  height: 18px;
}
.delete-button:hover {
  color: #ffb2aa;
  background: #392321;
}
.roster-next {
  padding-top: 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}
.roster-next p {
  color: var(--muted);
  font-size: 13px;
}
@media (max-width: 1050px) {
  .registration-layout {
    grid-template-columns: 350px minmax(0, 1fr);
    gap: 32px;
  }
  .roster-data {
    margin-left: 0;
  }
}
@media (max-width: 850px) {
  .registration-layout {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .form-row {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 400px) {
  .form-row {
    grid-template-columns: 1fr;
  }
  .roster-data {
    grid-column: 1 / -1;
    gap: 12px;
  }
  .roster-next .button {
    width: 100%;
  }
}
</style>
