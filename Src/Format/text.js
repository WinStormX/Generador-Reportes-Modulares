/**
 * Formatea un número como moneda
 * @param {number} amount - Monto a formatear
 * @returns {string} Monto formateado
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

/**
 * Construye el reporte textual
 * @param {Object} data - Datos para el reporte
 * @param {number} data.total - Total general
 * @param {number} data.avg - Promedio por registro
 * @param {Array} data.byCat - Totales por categoría ordenados
 * @param {Object} data.meta - Metadatos
 * @returns {string} Reporte formateado
 */
export function renderReport({ total, avg, byCat, meta }) {
    let output = '=== REPORTE DE VENTAS ===\n';
    output += `Fecha de ejecución: ${meta.fecha}\n`;
    output += `Registros procesados: ${meta.registros}\n\n`;
    
    output += '**Totales:**\n\n';
    output += `- Total general: ${formatCurrency(total)}\n`;
    output += `- Promedio por registro: ${formatCurrency(avg)}\n\n`;
    
    output += '**Por categoría (desc):**\n\n';
    
    if (byCat.length === 0) {
        output += 'No hay registros por categoría\n';
    } else {
        byCat.forEach((item, index) => {
            output += `${index + 1}) ${item.categoria}: ${formatCurrency(item.total)}\n`;
        });
    }
    
    output += '\n---';
    return output;
}