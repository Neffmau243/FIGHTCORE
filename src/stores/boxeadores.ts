import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Boxeador, FormularioBoxeador } from '@/types'
import { STORAGE_KEYS } from '@/constants'

/**
 * Store de boxeadores con persistencia en localStorage
 */
export const useBoxeadoresStore = defineStore('boxeadores', () => {
  const boxeadores = ref<Boxeador[]>([])
  const contadorId = ref<number>(1)

  /**
   * Cargar datos desde localStorage al inicializar
   * Incluye manejo de errores para localStorage
   */
  const cargarDatos = (): void => {
    try {
      const datosGuardados = localStorage.getItem(STORAGE_KEYS.BOXEADORES)
      const contadorGuardado = localStorage.getItem(STORAGE_KEYS.CONTADOR_ID)
      
      if (datosGuardados) {
        const parsed = JSON.parse(datosGuardados)
        // Validar que sea un array
        if (Array.isArray(parsed)) {
          boxeadores.value = parsed
        }
      }
      
      if (contadorGuardado) {
        const parsedContador = parseInt(contadorGuardado, 10)
        if (!isNaN(parsedContador)) {
          contadorId.value = parsedContador
        }
      }
    } catch (error) {
      console.error('Error al cargar datos desde localStorage:', error)
      // Si hay error, mantener valores por defecto
      boxeadores.value = []
      contadorId.value = 1
    }
  }

  /**
   * Guardar datos en localStorage
   * Incluye manejo de errores para localStorage lleno o bloqueado
   */
  const guardarDatos = (): boolean => {
    try {
      localStorage.setItem(STORAGE_KEYS.BOXEADORES, JSON.stringify(boxeadores.value))
      localStorage.setItem(STORAGE_KEYS.CONTADOR_ID, contadorId.value.toString())
      return true
    } catch (error) {
      console.error('Error al guardar datos en localStorage:', error)
      
      // Notificar al usuario si localStorage está lleno
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        alert('No se pueden guardar los datos. El almacenamiento está lleno.')
      }
      
      return false
    }
  }

  /**
   * Agregar un boxeador
   * @param formulario - Datos del formulario sin el ID
   * @returns El boxeador agregado o undefined si hubo error
   */
  const agregarBoxeador = (formulario: Omit<Boxeador, 'id'>): Boxeador | undefined => {
    try {
      const nuevoBoxeador: Boxeador = {
        id: contadorId.value++,
        nombre: formulario.nombre.trim(),
        peso: Number(formulario.peso),
        genero: formulario.genero,
        nivelEntrenamiento: formulario.nivelEntrenamiento,
        club: formulario.club.trim(),
      }
      
      boxeadores.value.push(nuevoBoxeador)
      
      const guardado = guardarDatos()
      
      if (!guardado) {
        // Revertir si no se pudo guardar
        boxeadores.value.pop()
        contadorId.value--
        return undefined
      }
      
      return nuevoBoxeador
    } catch (error) {
      console.error('Error al agregar boxeador:', error)
      return undefined
    }
  }

  /**
   * Eliminar un boxeador por ID
   * @param id - ID del boxeador a eliminar
   * @returns true si se eliminó correctamente
   */
  const eliminarBoxeador = (id: number): boolean => {
    try {
      const index = boxeadores.value.findIndex(b => b.id === id)
      
      if (index === -1) {
        return false
      }
      
      // Guardar referencia por si hay que revertir
      const boxeadorEliminado = boxeadores.value[index]!
      
      boxeadores.value.splice(index, 1)
      
      const guardado = guardarDatos()
      
      if (!guardado) {
        // Revertir si no se pudo guardar
        boxeadores.value.splice(index, 0, boxeadorEliminado)
        return false
      }
      
      return true
    } catch (error) {
      console.error('Error al eliminar boxeador:', error)
      return false
    }
  }

  /**
   * Limpiar todos los datos
   */
  const limpiarTodo = (): void => {
    try {
      boxeadores.value = []
      contadorId.value = 1
      localStorage.removeItem(STORAGE_KEYS.BOXEADORES)
      localStorage.removeItem(STORAGE_KEYS.CONTADOR_ID)
    } catch (error) {
      console.error('Error al limpiar datos:', error)
    }
  }

  // Cargar datos al inicializar
  cargarDatos()

  return {
    boxeadores,
    agregarBoxeador,
    eliminarBoxeador,
    limpiarTodo,
  }
})
