// Esperar a que el documento esté cargado
document.addEventListener('DOMContentLoaded', () => {
    console.log("Página de Pueblo Nuevo cargada correctamente.");

    // Ejemplo: Función para hacer scroll suave al hacer clic en los enlaces del menú
    const links = document.querySelectorAll('nav a');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                // El navegador ya lo hace por defecto, pero aquí podrías 
                // añadir animaciones personalizadas si lo deseas.
                console.log(`Navegando hacia: ${targetId}`);
            }
        });
    });
});
