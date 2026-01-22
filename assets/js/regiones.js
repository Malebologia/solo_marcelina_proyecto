document.addEventListener("DOMContentLoaded", () => {
    const regionSelect = document.getElementById("region");
    const comunaSelect = document.getElementById("comuna");
    let datosChile = []; // Aquí se guardan los datos del JSON

    // 1. Cargar el JSON local
    fetch("assets/js/regiones_y_comunas.json")
        .then(res => res.json())
        .then(data => {
            datosChile = data;
            // Llenar el select de regiones
            data.forEach((item, index) => {
                const option = document.createElement("option");
                option.value = index; // Usamos el índice como valor
                option.textContent = item.region;
                regionSelect.appendChild(option);
            });
        })
        .catch(err => console.error("Error cargando el archivo JSON:", err));

    // 2. Evento cuando cambia la región
    regionSelect.addEventListener("change", (e) => {
        const indexRegion = e.target.value;

        // Limpiar comunas
        comunaSelect.innerHTML = '<option value="">Seleccione Comuna</option>';
        
        if (indexRegion !== "") {
            const comunas = datosChile[indexRegion].comunas;
            
            comunas.forEach(comuna => {
                const option = document.createElement("option");
                option.value = comuna;
                option.textContent = comuna;
                comunaSelect.appendChild(option);
            });
            comunaSelect.disabled = false;
        } else {
            comunaSelect.disabled = true;
        }
    });
});