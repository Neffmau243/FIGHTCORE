import type { Boxeador, Emparejamiento, ResultadoEmparejamiento, CompatibilidadNivel, NivelEntrenamiento } from '@/types'
import { MAX_DIFERENCIA_PESO, PRIORIDADES } from '@/constants'

/**
 * Verifica si dos niveles de entrenamiento son compatibles
 * @param nivel1 - Primer nivel
 * @param nivel2 - Segundo nivel
 * @returns Compatibilidad y prioridad
 */
function nivelesCompatibles(nivel1: NivelEntrenamiento, nivel2: NivelEntrenamiento): CompatibilidadNivel {
  // Mismo nivel siempre es compatible (mayor prioridad)
  if (nivel1 === nivel2) {
    return { compatible: true, prioridad: PRIORIDADES.MISMO_NIVEL }
  }
  
  // Debutante puede pelear con Principiante (menor prioridad)
  if (
    (nivel1 === 'Debutante' && nivel2 === 'Principiante') ||
    (nivel1 === 'Principiante' && nivel2 === 'Debutante')
  ) {
    return { compatible: true, prioridad: PRIORIDADES.DEBUTANTE_PRINCIPIANTE }
  }
  
  return { compatible: false, prioridad: PRIORIDADES.INCOMPATIBLE }
}

/**
 * Normaliza el nombre del club para comparación
 * @param club - Nombre del club
 * @returns Club normalizado
 */
function normalizarClub(club: string): string {
  return (club || '').toLowerCase().trim()
}

/**
 * Empareja boxeadores según criterios:
 * 1. Mismo género
 * 2. Peso similar (±MAX_DIFERENCIA_PESO kg)
 * 3. Mismo nivel (Debutante puede pelear con Principiante)
 * 4. NO pueden ser del mismo club
 * 
 * @param boxeadores - Array de boxeadores a emparejar
 * @returns Objeto con emparejamientos exitosos y boxeadores sin pareja
 */
export function emparejarBoxeadores(boxeadores: Boxeador[]): ResultadoEmparejamiento {
  if (!boxeadores || boxeadores.length === 0) {
    return { emparejamientos: [], sinPareja: [] }
  }

  // Crear una copia para no mutar el original y asegurar tipo number en peso
  const disponibles = boxeadores.map(b => ({
    ...b,
    peso: Number(b.peso) || 0,
  }))
  
  const emparejamientos: Emparejamiento[] = []
  const sinPareja: Boxeador[] = []

  // Ordenar por peso y nivel para optimizar búsqueda
  disponibles.sort((a, b) => {
    const pesoA = a.peso
    const pesoB = b.peso
    if (pesoA !== pesoB) return pesoA - pesoB
    return (a.nivelEntrenamiento || '').localeCompare(b.nivelEntrenamiento || '')
  })

  // Marcar boxeadores ya emparejados
  const emparejados = new Set<number>()

  for (let i = 0; i < disponibles.length; i++) {
    const boxeador1 = disponibles[i]
    if (!boxeador1 || emparejados.has(boxeador1.id)) continue

    let mejorPareja: { 
      boxeador: Boxeador
      prioridad: number
      diferenciaPeso: number 
    } | null = null
    let menorDiferencia = Infinity

    // Buscar la mejor pareja
    for (let j = i + 1; j < disponibles.length; j++) {
      const boxeador2 = disponibles[j]
      if (!boxeador2 || emparejados.has(boxeador2.id)) continue
      
      // 1. Verificar mismo género
      if (boxeador1.genero !== boxeador2.genero) {
        continue
      }
      
      // 2. Verificar que no sean del mismo club
      const club1 = normalizarClub(boxeador1.club)
      const club2 = normalizarClub(boxeador2.club)
      
      if (club1 === club2) {
        continue
      }

      // 3. Verificar nivel compatible
      const compatibilidad = nivelesCompatibles(
        boxeador1.nivelEntrenamiento,
        boxeador2.nivelEntrenamiento
      )
      
      if (!compatibilidad.compatible) {
        continue
      }

      // 4. Calcular diferencia de peso
      const peso1 = boxeador1.peso
      const peso2 = boxeador2.peso
      const diferenciaPeso = Math.abs(peso1 - peso2)

      // 5. Verificar que esté dentro del límite permitido
      if (diferenciaPeso > MAX_DIFERENCIA_PESO) {
        continue
      }

      // 6. Buscar pareja óptima: priorizar mismo nivel, luego menor diferencia de peso
      const esMemorPrioridad = compatibilidad.prioridad < (mejorPareja?.prioridad ?? Infinity)
      const mismaPrioridadMenorPeso = 
        compatibilidad.prioridad === (mejorPareja?.prioridad ?? Infinity) && 
        diferenciaPeso < menorDiferencia
      
      if (esMemorPrioridad || mismaPrioridadMenorPeso) {
        mejorPareja = { 
          boxeador: boxeador2, 
          prioridad: compatibilidad.prioridad,
          diferenciaPeso,
        }
        menorDiferencia = diferenciaPeso
      }
    }

    // Si encontramos pareja, crear emparejamiento
    if (mejorPareja) {
      emparejamientos.push({
        id: `match-${emparejamientos.length + 1}`,
        boxeador1,
        boxeador2: mejorPareja.boxeador,
        diferenciaPeso: mejorPareja.diferenciaPeso,
      })
      emparejados.add(boxeador1.id)
      emparejados.add(mejorPareja.boxeador.id)
    } else {
      sinPareja.push(boxeador1)
    }
  }

  return { emparejamientos, sinPareja }
}
