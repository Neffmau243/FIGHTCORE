<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef } from 'vue'
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

const keyboardNavigation = shallowRef(false)
let focusAfterNavigation = false
const useKeyboard = () => {
  keyboardNavigation.value = true
}
const usePointer = () => {
  keyboardNavigation.value = false
}

onMounted(() => {
  document.addEventListener('keydown', useKeyboard, true)
  document.addEventListener('pointerdown', usePointer, true)
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', useKeyboard, true)
  document.removeEventListener('pointerdown', usePointer, true)
})

function prepareLeaving(element: Element) {
  element.setAttribute('inert', '')
  element.setAttribute('aria-hidden', 'true')
}

function prepareEntering(element: Element) {
  element.removeAttribute('inert')
  element.removeAttribute('aria-hidden')
  focusAfterNavigation = keyboardNavigation.value
}

function focusContent() {
  if (focusAfterNavigation) document.getElementById('contenido')?.focus({ preventScroll: true })
}
</script>

<template>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <Navbar />
  <main id="contenido" tabindex="-1">
    <RouterView v-slot="{ Component, route }">
      <Transition
        :name="String(route.meta.transition || 'page-reveal')"
        enter-active-class="page-enter-active"
        enter-to-class="page-enter-to"
        leave-active-class="page-leave-active"
        appear
        :css="!keyboardNavigation"
        @before-enter="prepareEntering"
        @before-leave="prepareLeaving"
        @after-enter="focusContent"
      >
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>
  <Footer />
</template>
