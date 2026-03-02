/**
 * Tipos y interfaces para la aplicación de boxeo
 */

export type Genero = 'Masculino' | 'Femenino'

export type NivelEntrenamiento = 
  | 'Debutante' 
  | 'Principiante' 
  | 'Intermedio' 
  | 'Avanzado' 
  | 'Profesional'

export interface Boxeador {
  id: number
  nombre: string
  peso: number
  genero: Genero
  nivelEntrenamiento: NivelEntrenamiento
  club: string
}

export interface FormularioBoxeador {
  nombre: string
  peso: string
  genero: Genero | ''
  nivelEntrenamiento: NivelEntrenamiento | ''
  club: string
}

export interface Emparejamiento {
  id: string
  boxeador1: Boxeador
  boxeador2: Boxeador
  diferenciaPeso: number
}

export interface ResultadoEmparejamiento {
  emparejamientos: Emparejamiento[]
  sinPareja: Boxeador[]
}

export interface CompatibilidadNivel {
  compatible: boolean
  prioridad: number
}
