import { jsPDF } from 'jspdf'
import 'jspdf-autotable'

export function generarPDFCombates(emparejamientos, combatesAutorizados) {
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

  // Procesar cada combate
  combatesParaPDF.forEach((match, index) => {
    // Verificar espacio en la página
    if (yPosition > pageHeight - 80) {
      doc.addPage()
      yPosition = 20
    }

    // Número de combate
    doc.setFillColor(255, 0, 0)
    doc.rect(10, yPosition, pageWidth - 20, 8, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bolditalic')
    doc.text(`COMBATE #${index + 1}`, pageWidth / 2, yPosition + 5.5, { align: 'center' })
    
    yPosition += 12
    doc.setTextColor(0, 0, 0)

    // Información del combate
    doc.setFontSize(10)
    doc.setFont('helvetica', 'italic')
    doc.text(`Diferencia de peso: ${match.diferenciaPeso}kg`, pageWidth / 2, yPosition, { align: 'center' })
    
    yPosition += 8

    // Tabla con información de los boxeadores
    const tableData = [
      // Headers
      ['', 'ESQUINA AZUL', 'ESQUINA ROJA'],
      // Nombres
      ['Nombre', match.boxeador1.nombre, match.boxeador2.nombre],
      // Peso
      ['Peso', `${match.boxeador1.peso} kg`, `${match.boxeador2.peso} kg`],
      // Género
      ['Género', match.boxeador1.genero, match.boxeador2.genero],
      // Nivel
      ['Nivel', match.boxeador1.nivelEntrenamiento, match.boxeador2.nivelEntrenamiento],
      // Club
      ['Club', match.boxeador1.club, match.boxeador2.club]
    ]

    doc.autoTable({
      startY: yPosition,
      head: [tableData[0]],
      body: tableData.slice(1),
      theme: 'grid',
      headStyles: {
        fillColor: [0, 0, 0],
        textColor: [255, 255, 255],
        fontStyle: 'bolditalic',
        halign: 'center'
      },
      columnStyles: {
        0: { fillColor: [240, 240, 240], fontStyle: 'bolditalic', cellWidth: 30 },
        1: { fillColor: [200, 220, 255], halign: 'center', fontStyle: 'italic' }, // Azul claro
        2: { fillColor: [255, 200, 200], halign: 'center', fontStyle: 'italic' }  // Rojo claro
      },
      styles: {
        fontSize: 10,
        cellPadding: 3
      },
      margin: { left: 10, right: 10 }
    })

    yPosition = doc.lastAutoTable.finalY + 15
  })

  // Footer en la última página
  const totalPages = doc.internal.getNumberOfPages()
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
  const nombreArchivo = `Combates_${new Date().toISOString().split('T')[0]}.pdf`
  
  // Descargar PDF
  doc.save(nombreArchivo)
}
