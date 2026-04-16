/**
 * Lógica principal del sistema (Requisito 33, 102)
 */

// Variable global para almacenar los países y filtrar localmente
let todosLosPaises = [];

// UN SOLO listener para manejar todas las páginas (Requisito 108)
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('paises-container')) {
        cargarListado();
    } else if (document.getElementById('info-pais-container')) {
        cargarDetalle();
    }
});

/**
 * Función para cargar y mostrar el listado de países (Requisito 51-55)
 */
async function cargarListado() {
    const container = document.getElementById('paises-container');
    const loader = document.getElementById('loader');
    const inputBuscador = document.getElementById('buscador');
    const errorMsg = document.getElementById('error-message');

    if (loader) loader.style.display = 'block';
    
    // Ocultar error al iniciar nueva carga
    if (errorMsg) errorMsg.className = 'error-hidden';

    // Consumo de API (Requisito 32, 53)
    const paises = await obtenerPaises();
    
    if (loader) loader.style.display = 'none';

    if (!paises) {
        if (errorMsg) errorMsg.className = 'error-visible'; // Requisito 36
        return;
    }

    todosLosPaises = paises;
    renderizarTarjetas(todosLosPaises);

    // Requisito 179: Buscador (Bonus)
    if (inputBuscador) {
        inputBuscador.addEventListener('input', (e) => {
            const texto = e.target.value.toLowerCase();
            const filtrados = todosLosPaises.filter(pais => 
                pais.name.common.toLowerCase().includes(texto)
            );
            renderizarTarjetas(filtrados);
        });
    }
}

/**
 * Función auxiliar para pintar las tarjetas (Requisito 33, 167)
 */
function renderizarTarjetas(lista) {
    const container = document.getElementById('paises-container');
    if (!container) return;
    
    container.innerHTML = ''; 

    lista.forEach(pais => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${pais.flags.svg}" alt="Bandera">
            <h3>${pais.name.common}</h3>
            <p><strong>Capital:</strong> ${pais.capital ? pais.capital[0] : 'N/A'}</p>
            <a href="detalle.html?nombre=${encodeURIComponent(pais.name.common)}" class="btn-main">Ver detalle</a>
        `;
        container.appendChild(card);
    });
}

/**
 * Función para cargar la información completa de un país (Requisito 68-88)
 */
async function cargarDetalle() {
    const container = document.getElementById('info-pais-container');
    const loader = document.getElementById('loader-detalle');
    const errorElem = document.getElementById('error-detalle');
    
    const params = new URLSearchParams(window.location.search);
    const nombrePais = params.get('nombre');

    if (!nombrePais) return;

    // Asegurarnos de que el error esté oculto antes de empezar
    if (errorElem) 
    {
        errorElem.className = 'error-hidden';
        errorElem.style.display = 'none';
    }
    
    if (loader) loader.style.display = 'block';

    const pais = await obtenerPaisPorNombre(nombrePais);
    
    if (loader) loader.style.display = 'none';

    if (!pais) {
        if (errorElem) {
            errorElem.className = 'error-visible';
            errorElem.style.display = 'block';
            errorElem.innerText = 'No se pudo cargar la información de este país.';    
        }
        return;
    }

    // SI EL PAÍS CARGÓ BIEN, ocultamos el error por si acaso
    if (errorElem){
        errorElem.innerText = "";
        errorElem.style.display = 'none';
    } 

    // Extraer idiomas de forma segura
    const idiomas = pais.languages ? Object.values(pais.languages).join(', ') : 'No disponible';

    // Mostrar información completa (Requisito 80-87)
    container.innerHTML = `
        <div class="detalle-grid">
            <div class="detalle-img">
                <img src="${pais.flags.svg}" alt="Bandera de ${pais.name.common}">
            </div>
            <div class="detalle-info">
                <h1>${pais.name.common}</h1>
                <p><strong>Capital:</strong> ${pais.capital ? pais.capital[0] : 'N/A'}</p>
                <p><strong>Región:</strong> ${pais.region}</p>
                <p><strong>Población:</strong> ${pais.population.toLocaleString()}</p>
                <p><strong>Idiomas:</strong> ${idiomas}</p>
            </div>
        </div>
    `;
}