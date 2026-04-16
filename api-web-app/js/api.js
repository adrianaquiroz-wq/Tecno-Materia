// URL base de la API de Países (Requisito 21)
const BASE_URL = 'https://restcountries.com/v3.1';

/**
 * Función para obtener todos los países (Requisito 32, 53)
 * Se solicitan campos específicos para optimizar la carga (Requisito 29)
 */
async function obtenerPaises() {
    try {
        const response = await fetch(`${BASE_URL}/all?fields=name,flags,capital,region,population,languages`);
        
        // Verificamos si la respuesta es correcta (Requisito 36)
        if (!response.ok) {
            throw new Error('Error al conectar con la API de países');
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error:", error);
        // Retornamos null para que app.js sepa que hubo un error
        return null;
    }
}

/**
 * Función para obtener un país específico por su nombre (Requisito 68-69)
 * Útil para la página de detalle
 */
async function obtenerPaisPorNombre(nombre) {
    try {
        const response = await fetch(`${BASE_URL}/name/${nombre}?fullText=true`);
        
        if (!response.ok) {
            throw new Error('No se pudo encontrar la información del país');
        }
        
        const data = await response.json();
        return data[0]; // La API devuelve un array, tomamos el primer resultado
    } catch (error) {
        console.error("Error al obtener detalle:", error);
        return null;
    }
}