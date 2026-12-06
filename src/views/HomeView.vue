<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useBoxeadoresStore } from '@/stores/boxeadores'
import fighterImage from '@/assets/images/khabib-nurmagomedov-3840x2160-16673.jpg'

const store = useBoxeadoresStore()
</script>

<template>
  <section class="home" aria-labelledby="home-title">
    <div class="hero-media" aria-hidden="true">
      <img :src="fighterImage" alt="" width="3840" height="2160" fetchpriority="high" />
    </div>
    <div class="hero wrap">
      <div class="hero-copy">
        <h1 id="home-title" class="hero-title">CADA COMBATE<br />EMPIEZA <span>AQUÍ.</span></h1>
        <p class="hero-description">Organiza los cruces.<br />Que empiece la pelea.</p>
        <p class="hero-detail">
          Registra a tus peleadores, encuentra rivales compatibles y prepara la cartelera de tu
          próximo evento.
        </p>
        <div class="hero-actions">
          <RouterLink to="/registro" class="button"
            >{{ store.boxeadores.length ? 'Continuar registro' : 'Registrar peleadores'
            }}<svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              aria-hidden="true"
            >
              <path d="M4 12h15M13 5l7 7-7 7" /></svg
          ></RouterLink>
          <RouterLink to="/emparejamiento" class="text-link"
            >Ver emparejamientos<svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              aria-hidden="true"
            >
              <path d="m9 5 7 7-7 7" /></svg
          ></RouterLink>
        </div>
        <p class="hero-note">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            aria-hidden="true"
          >
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V6a4 4 0 0 1 8 0v4M12 14v3" /></svg
          >Tu registro se guarda en este navegador.
        </p>
      </div>
      <ol class="workflow" aria-label="Cómo preparar tu cartelera">
        <li>
          <span class="step-number">01</span>
          <div>
            <h2>Registra a tu equipo</h2>
            <p>Peso, nivel y club de cada peleador.</p>
          </div>
        </li>
        <li>
          <span class="step-number">02</span>
          <div>
            <h2>Encuentra los combates</h2>
            <p>Rivales compatibles, hasta 5 kg de diferencia.</p>
          </div>
        </li>
        <li>
          <span class="step-number">03</span>
          <div>
            <h2>Prepara tu cartelera</h2>
            <p>Autoriza los cruces y exporta el PDF.</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.home {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: #101112;
}
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: calc(100svh - 81px);
  padding-top: clamp(56px, 9vh, 112px);
}
.hero-media {
  position: absolute;
  inset: 0 0 0 34%;
  z-index: -1;
}
.hero-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 55% center;
  filter: saturate(0.2);
}
.hero-media::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, #101112 0%, rgba(16, 17, 18, 0.85) 12%, rgba(16, 17, 18, 0.05) 65%),
    linear-gradient(0deg, #101112 0%, transparent 35%);
}
.hero-copy {
  max-width: 720px;
  padding-bottom: 64px;
}
.hero-title {
  font-family: var(--display);
  font-size: clamp(56px, 5.5vw, 80px);
  line-height: 1.02;
  font-weight: 400;
  letter-spacing: -0.04em;
}
.hero-title span {
  color: var(--brand-red);
}
.hero-description {
  margin-top: 32px;
  font-size: 22px;
  line-height: 1.4;
  font-weight: 500;
}
.hero-detail {
  max-width: 42ch;
  margin-top: 16px;
  color: #b6b7ba;
  font-size: 16px;
  line-height: 1.7;
}
.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
  margin-top: 32px;
}
.hero-actions .button {
  min-height: 52px;
}
.hero-note {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--muted);
  font-size: 12px;
  margin-top: 24px;
}
.hero-note svg {
  width: 15px;
  height: 15px;
}
.workflow {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 32px;
  padding: 32px 0 36px;
  margin: 0;
  list-style: none;
  border-top: 1px solid #4b4c4e;
}
.workflow li {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.step-number {
  color: var(--brand-red);
  font-family: var(--display);
  font-size: 24px;
  font-weight: 400;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
.workflow h2 {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
}
.workflow p {
  color: var(--muted);
  font-size: 13px;
  margin-top: 5px;
}
@media (min-width: 1600px) {
  .hero-media {
    inset-inline-start: 40%;
  }
}
@media (max-width: 1000px) {
  .hero-title {
    font-size: 60px;
  }
  .hero-media {
    inset-inline-start: 24%;
    opacity: 0.7;
  }
  .hero-media::after {
    background:
      linear-gradient(90deg, #101112 0%, rgba(16, 17, 18, 0.85) 15%, rgba(16, 17, 18, 0.15) 100%),
      linear-gradient(0deg, #101112 0%, transparent 50%);
  }
  .workflow {
    gap: 24px;
  }
  .workflow li {
    gap: 10px;
  }
}
@media (max-width: 700px) {
  .hero {
    padding-top: 64px;
    min-height: auto;
  }
  .hero-media {
    inset: 0 -36% auto 0;
    height: 570px;
    opacity: 0.5;
  }
  .hero-media img {
    object-position: 60% center;
  }
  .hero-media::after {
    background:
      linear-gradient(90deg, rgba(16, 17, 18, 0.75), rgba(16, 17, 18, 0.3)),
      linear-gradient(0deg, #101112, transparent 75%);
  }
  .hero-copy {
    padding-bottom: 48px;
  }
  .hero-title {
    font-size: clamp(30px, 8.9vw, 56px);
  }
  .hero-description {
    margin-top: 24px;
    font-size: 20px;
  }
  .hero-detail {
    font-size: 14px;
    max-width: 37ch;
  }
  .hero-actions {
    align-items: stretch;
    flex-direction: column;
    gap: 12px;
    margin-top: 28px;
  }
  .hero-actions .text-link {
    justify-content: center;
  }
  .hero-note {
    justify-content: center;
    font-size: 11px;
  }
  .workflow {
    grid-template-columns: 1fr;
    gap: 24px;
    padding-block: 28px;
  }
  .workflow li {
    gap: 16px;
  }
  .workflow p {
    margin-top: 3px;
  }
}
</style>
