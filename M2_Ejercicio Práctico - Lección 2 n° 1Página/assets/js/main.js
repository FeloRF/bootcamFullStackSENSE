// Espera a que el DOM esté completamente cargado (buena práctica)
document.addEventListener('DOMContentLoaded', () => {

    // 1. Seleccionar el elemento
    const botonIrArriba = document.getElementById('btn-ir-arriba');

    // 2. Adjuntar el listener de evento 'click'
    botonIrArriba.addEventListener('click', () => {
        
        // 3. Ejecutar la acción de scroll suave
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});