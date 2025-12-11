/**
 * Calcula totales generales
 * @param {Array} rows - Registros normalizados
 * @returns {Object} Total y promedio
 */
export function totals(rows) {
    if (!Array.isArray(rows) || rows.length === 0) {
        return { total: 0, avg: 0 };
    }
    
    const total = rows.reduce((sum, row) => sum + row.monto, 0);
    const avg = total / rows.length;
    
    return {
        total: Number(total.toFixed(2)),
        avg: Number(avg.toFixed(2))
    };
}

/**
 * Agrupa y suma montos por categoría
 * @param {Array} rows - Registros normalizados
 * @returns {Array} Array de objetos {categoria, total} ordenado descendente
 */
export function byCategory(rows) {
    if (!Array.isArray(rows) || rows.length === 0) {
        return [];
    }
    
    // Agrupar por categoría
    const grouped = rows.reduce((acc, row) => {
        const cat = row.categoria;
        acc[cat] = (acc[cat] || 0) + row.monto;
        return acc;
    }, {});
    
    // Convertir a array y ordenar descendente
    return Object.entries(grouped)
        .map(([categoria, total]) => ({
            categoria,
            total: Number(total.toFixed(2))
        }))
        .sort((a, b) => b.total - a.total);
}