// Esperamos a que el DOM esté completamente cargado para ejecutar el código
document.addEventListener('DOMContentLoaded', () => {

    const projectsContainer = document.getElementById('projects-container');
    const apiUrl = 'http://127.0.0.1:8000/projects';

    console.log("DOM cargado. Iniciando la petición fetch a:", apiUrl);

    // Realizar la petición GET a la API
    fetch(apiUrl)
        .then(response => {
            console.log("Respuesta recibida. Estado:", response.status, response.statusText);
            // Si la respuesta no es exitosa, se lanza un error
            if (!response.ok) {
                throw new Error('Error al obtener los datos.');
            }
            // Retorna la respuesta en formato JSON
            return response.json();
        })
        .then(apiData => {
            console.log("Datos de la API procesados:", apiData);
            // El objeto 'apiData' contiene la clave 'projects' que es un array
            const projects = apiData.projects;

            // Creamos un string HTML para todos los proyectos
            let htmlContent = '<ul>';
            projects.forEach(project => {
                htmlContent += `
                    <li>
                        <strong>ID:</strong> ${project.id}<br>
                        <strong>Nombre:</strong> ${project.name}<br>
                        <strong>Estado:</strong> ${project.status}
                    </li>
                `;
            });
            htmlContent += '</ul>';

            // Inyectamos todo el HTML en el contenedor
            projectsContainer.innerHTML = htmlContent;
        })
        .catch(error => {
            console.error('Error en la petición:', error);
            projectsContainer.innerHTML = `<p style="color: red;">No se pudieron cargar los proyectos.</p>`;
        });
});