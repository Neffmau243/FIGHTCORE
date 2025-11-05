/**
 * Empareja boxeadores según criterios:
 * 1. Mismo género
 * 2. Peso similar (±5kg)
 * 3. Mismo nivel (Debutante puede pelear con Principiante)
 * 4. NO pueden ser del mismo club
 */
export function emparejarBoxeadores(boxeadores) {
  if (!boxeadores || boxeadores.length === 0) {
    return { emparejamientos: [], sinPareja: [] }
  }

  // Crear una copia para no mutar el original y convertir peso a número
  const disponibles = boxeadores.map(b => ({
    ...b,
    peso: Number(b.peso)
  }))
  
  const emparejamientos = []
  const sinPareja = []

  // Ordenar por peso y nivel
  disponibles.sort((a, b) => {
    const pesoA = Number(a.peso) || 0
    const pesoB = Number(b.peso) || 0
    if (pesoA !== pesoB) return pesoA - pesoB
    return (a.nivelEntrenamiento || '').localeCompare(b.nivelEntrenamiento || '')
  })

  // Marcar boxeadores ya emparejados
  const emparejados = new Set()

  for (let i = 0; i < disponibles.length; i++) {
    if (emparejados.has(disponibles[i].id)) continue

    const boxeador1 = disponibles[i]
    let mejorPareja = null
    let menorDiferencia = Infinity

    // Buscar la mejor pareja
    for (let j = i + 1; j < disponibles.length; j++) {
      if (emparejados.has(disponibles[j].id)) continue

      const boxeador2 = disponibles[j]
      
      // Verificar mismo género
      if (boxeador1.genero !== boxeador2.genero) {
        continue
      }
      
      // Verificar que no sean del mismo club
      const club1 = (boxeador1.club || '').toLowerCase().trim()
      const club2 = (boxeador2.club || '').toLowerCase().trim()
      
      if (club1 === club2) {
        continue
      }

      // Verificar nivel compatible
      const nivelesCompatibles = (nivel1, nivel2) => {
        // Mismo nivel siempre es compatible
        if (nivel1 === nivel2) return { compatible: true, prioridad: 1 }
        
        // Debutante puede pelear con Principiante (prioridad baja)
        if ((nivel1 === 'Debutante' && nivel2 === 'Principiante') ||
            (nivel1 === 'Principiante' && nivel2 === 'Debutante')) {
          return { compatible: true, prioridad: 2 }
        }
        
        return { compatible: false, prioridad: 999 }
      }
      
      const compatibilidad = nivelesCompatibles(boxeador1.nivelEntrenamiento, boxeador2.nivelEntrenamiento)
      
      if (!compatibilidad.compatible) {
        continue
      }

      // Calcular diferencia de peso
      const peso1 = Number(boxeador1.peso) || 0
      const peso2 = Number(boxeador2.peso) || 0
      const diferenciaPeso = Math.abs(peso1 - peso2)

      // Buscar pareja con peso más cercano (máximo 5kg de diferencia)
      // Priorizar mismo nivel sobre peso similar
      if (diferenciaPeso <= 5) {
        const esMemorPrioridad = compatibilidad.prioridad < (mejorPareja ? mejorPareja.prioridad : Infinity)
        const mismaPrioridadMenorPeso = compatibilidad.prioridad === (mejorPareja ? mejorPareja.prioridad : Infinity) && 
                                        diferenciaPeso < menorDiferencia
        
        if (esMemorPrioridad || mismaPrioridadMenorPeso) {
          mejorPareja = { 
            boxeador: boxeador2, 
            prioridad: compatibilidad.prioridad,
            diferenciaPeso 
          }
          menorDiferencia = diferenciaPeso
        }
      }
    }

    // Si encontramos pareja, crear emparejamiento
    if (mejorPareja) {
      emparejamientos.push({
        id: `match-${emparejamientos.length + 1}`,
        boxeador1,
        boxeador2: mejorPareja.boxeador,
        diferenciaPeso: mejorPareja.diferenciaPeso
      })
      emparejados.add(boxeador1.id)
      emparejados.add(mejorPareja.boxeador.id)
    } else {
      sinPareja.push(boxeador1)
    }
  }

  return { emparejamientos, sinPareja }
}
