import { jsPDF } from 'jspdf'
import type { Emparejamiento } from '@/types'

/**
 * Tipo RGB para colores
 */
type RGB = [number, number, number]

/**
 * Genera un PDF con los combates autorizados
 * @param emparejamientos - Lista de emparejamientos
 * @param combatesAutorizados - Set con los IDs de combates autorizados
 */
export function generarPDFCombates(
  emparejamientos: Emparejamiento[], 
  combatesAutorizados: Set<string>
): void {
  const doc = new jsPDF()
  
  // Filtrar solo los combates autorizados
  const combatesParaPDF = emparejamientos.filter(match => 
    combatesAutorizados.has(match.id)
  )

  if (combatesParaPDF.length === 0) {
    alert('No hay combates autorizados para generar PDF')
    return
  }

  // Configuración
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  let yPosition = 20

  // Título principal
  doc.setFontSize(24)
  doc.setFont('helvetica', 'bolditalic')
  doc.setTextColor(0, 0, 0)
  doc.text('CARTELERA DE COMBATES', pageWidth / 2, yPosition, { align: 'center' })
  
  yPosition += 10
  doc.setFontSize(12)
  doc.setFont('helvetica', 'italic')
  const fecha = new Date().toLocaleDateString('es-ES', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
  doc.text(fecha, pageWidth / 2, yPosition, { align: 'center' })
  
  yPosition += 15

  // Función auxiliar para dibujar una fila de la tabla
  const dibujarFila = (
    startX: number,
    colWidth: number,
    rowHeight: number,
    label: string, 
    valor1: string, 
    valor2: string, 
    colorFondo1: RGB, 
    colorFondo2: RGB
  ): void => {
    doc.setTextColor(0, 0, 0)
    
    // Columna 1 (Label) - Fondo gris
    doc.setFillColor(240, 240, 240)
    doc.rect(startX, yPosition, colWidth, rowHeight, 'FD')
    doc.setFont('helvetica', 'bolditalic')
    doc.text(label, startX + 2, yPosition + 5.5)
    
    // Columna 2 (Esquina Azul)
    doc.setFillColor(...colorFondo1)
    doc.rect(startX + colWidth, yPosition, colWidth, rowHeight, 'FD')
    doc.setFont('helvetica', 'italic')
    doc.text(valor1, startX + colWidth + colWidth/2, yPosition + 5.5, { align: 'center' })
    
    // Columna 3 (Esquina Roja)
    doc.setFillColor(...colorFondo2)
    doc.rect(startX + colWidth*2, yPosition, colWidth, rowHeight, 'FD')
    doc.setFont('helvetica', 'italic')
    doc.text(valor2, startX + colWidth*2 + colWidth/2, yPosition + 5.5, { align: 'center' })
    
    yPosition += rowHeight
  }

  // Procesar cada combate
  combatesParaPDF.forEach((match, index) => {
    // Verificar espacio en la página
    if (yPosition > pageHeight - 100) {
      doc.addPage()
      yPosition = 20
    }

    // Número de combate (barra roja)
    doc.setFillColor(255, 0, 0)
    doc.rect(10, yPosition, pageWidth - 20, 8, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bolditalic')
    doc.text(`COMBATE #${index + 1}`, pageWidth / 2, yPosition + 5.5, { align: 'center' })
    
    yPosition += 12
    doc.setTextColor(0, 0, 0)

    // Diferencia de peso
    doc.setFontSize(10)
    doc.setFont('helvetica', 'italic')
    doc.text(`Diferencia de peso: ${match.diferenciaPeso.toFixed(1)}kg`, pageWidth / 2, yPosition, { align: 'center' })
    
    yPosition += 10

    // Dimensiones de la tabla
    const startX = 15
    const colWidth = (pageWidth - 30) / 3
    const rowHeight = 8

    // Headers de la tabla
    doc.setFillColor(0, 0, 0)
    doc.rect(startX, yPosition, pageWidth - 30, rowHeight, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'bolditalic')
    doc.setFontSize(10)
    
    doc.text('', startX + 2, yPosition + 5.5)
    doc.text('ESQUINA AZUL', startX + colWidth + colWidth/2, yPosition + 5.5, { align: 'center' })
    doc.text('ESQUINA ROJA', startX + colWidth*2 + colWidth/2, yPosition + 5.5, { align: 'center' })
    
    yPosition += rowHeight

    // Colores para las esquinas
    const colorAzul: RGB = [200, 220, 255]
    const colorRojo: RGB = [255, 200, 200]

    // Dibujar filas de datos
    dibujarFila(startX, colWidth, rowHeight, 'Nombre', match.boxeador1.nombre, match.boxeador2.nombre, colorAzul, colorRojo)
    dibujarFila(startX, colWidth, rowHeight, 'Peso', `${match.boxeador1.peso} kg`, `${match.boxeador2.peso} kg`, colorAzul, colorRojo)
    dibujarFila(startX, colWidth, rowHeight, 'Género', match.boxeador1.genero, match.boxeador2.genero, colorAzul, colorRojo)
    dibujarFila(startX, colWidth, rowHeight, 'Nivel', match.boxeador1.nivelEntrenamiento, match.boxeador2.nivelEntrenamiento, colorAzul, colorRojo)
    dibujarFila(startX, colWidth, rowHeight, 'Club', match.boxeador1.club, match.boxeador2.club, colorAzul, colorRojo)

    yPosition += 15
  })

  // Footer en todas las páginas
  const totalPages = (doc as any).internal.getNumberOfPages()
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.setTextColor(128, 128, 128)
    doc.text(
      `Página ${i} de ${totalPages}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    )
  }

  // Generar nombre del archivo con fecha
  const fechaArchivo = new Date().toISOString().split('T')[0]
  const nombreArchivo = `Combates_${fechaArchivo}.pdf`
  
  // Descargar PDF
  doc.save(nombreArchivo)
}
