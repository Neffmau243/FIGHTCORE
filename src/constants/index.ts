/**
 * Constantes de la aplicación
 */

import type { NivelEntrenamiento, Genero } from '@/types'

/**
 * Diferencia máxima de peso permitida entre boxeadores (en kg)
 */
export const MAX_DIFERENCIA_PESO = 5

/**
 * Límites de peso permitidos (en kg)
 */
export const LIMITES_PESO = {
  MIN: 40,
  MAX: 150,
} as const

/**
 * Niveles de entrenamiento disponibles
 */
export const NIVELES_ENTRENAMIENTO: NivelEntrenamiento[] = [
  'Debutante',
  'Principiante',
  'Intermedio',
  'Avanzado',
  'Profesional',
] as const

/**
 * Géneros disponibles
 */
export const GENEROS: Genero[] = ['Masculino', 'Femenino'] as const

/**
 * Prioridades de emparejamiento
 * Menor número = mayor prioridad
 */
export const PRIORIDADES = {
  MISMO_NIVEL: 1,
  DEBUTANTE_PRINCIPIANTE: 2,
  INCOMPATIBLE: 999,
} as const

/**
 * Configuración de localStorage
 */
export const STORAGE_KEYS = {
  BOXEADORES: 'boxeadores',
  CONTADOR_ID: 'contadorId',
} as const

/**
 * Duracion de mensajes (en ms)
 */
export const DURACION_MENSAJE_EXITO = 3000

/**
 * Colores de esquinas
 */
export const ESQUINAS = {
  AZUL: 'ESQUINA AZUL',
  ROJA: 'ESQUINA ROJA',
} as const
