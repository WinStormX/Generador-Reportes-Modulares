/**
 * Normaliza y valida registros de entrada
 * @param {Array} records - Array de registros a normalizar
 * @returns {Array} Registros normalizados
 */
export function normalize(records) {
    if (!Array.isArray(records)) {
        throw new Error('El dataset debe ser un array');
    }
    
    return records.map((record, index) => {
        // Validar estructura básica
        if (typeof record !== 'object' || record === null) {
            throw new Error(`Registro ${index} no es un objeto válido`);
        }
        
        // Normalizar categoría
        let categoria = record.categoria;
        if (typeof categoria !== 'string' || categoria.trim() === '') {
            categoria = 'sin-categoría';
        } else {
            categoria = categoria.trim().toLowerCase();
        }
        
        // Validar y normalizar monto
        let monto = record.monto;
        if (typeof monto !== 'number' || Number.isNaN(monto)) {
            // Intentar conversión si es string
            if (typeof monto === 'string') {
                monto = parseFloat(monto);
            }
            
            if (typeof monto !== 'number' || Number.isNaN(monto)) {
                throw new Error(`Monto inválido en registro ${index}: "${record.monto}"`);
            }
        }
        
        if (monto < 0) {
            throw new Error(`Monto negativo en registro ${index}: ${monto}`);
        }
        
        return {
            categoria,
            monto: Number(monto.toFixed(2)) // Redondear a 2 decimales
        };
    });
}