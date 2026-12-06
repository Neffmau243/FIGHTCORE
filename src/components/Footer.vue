<script setup lang="ts">
defineOptions({ name: 'AppFooter' })
const currentYear = new Date().getFullYear()

const contacto = {
  correo: 'forthehorde400@gmail.com',
  telefono: '955 076 031',
  telefonoLink: '+51955076031',
  whatsapp: '51955076031',
}
</script>

<template>
  <footer class="footer">
    <div class="footer-inner wrap">
      <div class="footer-brand">FIGHTCORE <span>Sistema de emparejamiento de combates</span></div>

      <address class="footer-contact" aria-label="Contacto">
        <p class="contact-title">Contáctanos</p>
        <a :href="`mailto:${contacto.correo}`" class="contact-link">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="1.5" />
            <path d="m3.5 6 8.5 7 8.5-7" />
          </svg>
          {{ contacto.correo }}
        </a>
        <a
          :href="`https://wa.me/${contacto.whatsapp}`"
          class="contact-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8L4 20Z" />
            <path
              d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a4.5 4.5 0 0 1-2.2-2.2l.8-1-1-2L9.5 8"
            />
          </svg>
          WhatsApp {{ contacto.telefono }}
        </a>
        <a :href="`tel:${contacto.telefonoLink}`" class="contact-link">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <path
              d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
            />
          </svg>
          Llamar
        </a>
      </address>

      <p class="footer-copy">© {{ currentYear }} FightCore</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border);
  background: rgba(16, 17, 18, 0.82);
}
.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  min-height: 100px;
  padding-block: 24px;
}
.footer-brand {
  font-family: var(--display);
  font-size: 24px;
  font-style: italic;
  font-weight: 800;
}
.footer-brand span {
  display: block;
  margin-top: 2px;
  color: var(--muted);
  font-family: var(--body);
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
}
.footer-contact {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  column-gap: 24px;
  font-style: normal;
}
.contact-title {
  color: var(--text);
  font-family: var(--display);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.contact-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  color: var(--muted);
  font-size: 13px;
  text-underline-offset: 4px;
  overflow-wrap: anywhere;
  transition: color 160ms ease;
}
.contact-link svg {
  width: 18px;
  height: 18px;
  color: var(--accent-text);
}
.footer-copy {
  color: var(--muted);
  font-size: 12px;
}
@media (hover: hover) and (pointer: fine) {
  .contact-link:hover {
    color: var(--text);
    text-decoration: underline;
  }
}
@media (max-width: 1000px) {
  .footer-inner {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 16px 32px;
  }
  .footer-brand {
    width: 100%;
  }
  .footer-copy {
    width: 100%;
  }
}
@media (max-width: 700px) {
  .footer-contact {
    flex-direction: column;
    align-items: flex-start;
  }
  .contact-title {
    margin-bottom: 4px;
  }
}
</style>
