<script setup lang="ts">
defineOptions({ name: 'AppFooter' })
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer-inner wrap">
      <div class="footer-brand">FIGHTCORE <span>Sistema de emparejamiento de combates</span></div>
      <a href="mailto:contacto@fightcore.com">contacto@fightcore.com</a>
      <p>© {{ currentYear }} FightCore</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border);
  background: var(--background);
}
.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 100px;
  padding-block: 24px;
}
.footer-brand {
  font-family: var(--display);
  font-size: 20px;
  font-weight: 400;
}
.footer-brand span {
  display: block;
  margin-top: 2px;
  color: var(--muted);
  font-family: var(--body);
  font-weight: 400;
  font-size: 12px;
}
.footer p,
.footer a {
  color: var(--muted);
  font-size: 12px;
}
.footer a {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  text-underline-offset: 4px;
}
.footer a:hover {
  color: var(--text);
  text-decoration: underline;
}
@media (max-width: 700px) {
  .footer-inner {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 16px;
  }
  .footer-brand {
    width: 100%;
  }
  .footer p {
    align-self: center;
  }
}
</style>
