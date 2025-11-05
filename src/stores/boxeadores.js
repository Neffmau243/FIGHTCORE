import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useBoxeadoresStore = defineStore('boxeadores', () => {
  const boxeadores = ref([])
  const contadorId = ref(1)

  // Cargar datos desde localStorage al inicializar
  const cargarDatos = () => {
    const datosGuardados = localStorage.getItem('boxeadores')
    const contadorGuardado = localStorage.getItem('contadorId')
    
    if (datosGuardados) {
      boxeadores.value = JSON.parse(datosGuardados)
    }
    if (contadorGuardado) {
      contadorId.value = parseInt(contadorGuardado)
    }
  }

  // Guardar datos en localStorage
  const guardarDatos = () => {
    localStorage.setItem('boxeadores', JSON.stringify(boxeadores.value))
    localStorage.setItem('contadorId', contadorId.value.toString())
  }

  // Agregar un boxeador
  const agregarBoxeador = (boxeador) => {
    const nuevoBoxeador = {
      id: contadorId.value++,
      ...boxeador
    }
    boxeadores.value.push(nuevoBoxeador)
    guardarDatos()
    return nuevoBoxeador
  }

  // Eliminar un boxeador
  const eliminarBoxeador = (id) => {
    boxeadores.value = boxeadores.value.filter(b => b.id !== id)
    guardarDatos()
  }

  // Limpiar todos los datos
  const limpiarTodo = () => {
    boxeadores.value = []
    contadorId.value = 1
    localStorage.removeItem('boxeadores')
    localStorage.removeItem('contadorId')
  }

  // Cargar datos al inicializar
  cargarDatos()

  return {
    boxeadores,
    agregarBoxeador,
    eliminarBoxeador,
    limpiarTodo
  }
})
