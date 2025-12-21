// ===============================
// SESIÓN DE USUARIO (SIMULADA)
// ===============================

// obtener sesión
function obtenerSesion() {
    return JSON.parse(localStorage.getItem("sesionUsuario"));
}

// guardar sesión
function guardarSesion(sesion) {
    localStorage.setItem("sesionUsuario", JSON.stringify(sesion));
}

// iniciar sesión (simulada)
function iniciarSesion(nombreUsuario) {
    const sesion = {
        nombre: nombreUsuario,
        ultimaActividad: new Date().toISOString(),
        historial: []
    };
    guardarSesion(sesion);
    console.log("Sesión iniciada:", sesion);
}

// registrar página visitada
function registrarLocalizacion() {
    const sesion = obtenerSesion();
    if (!sesion) return;

    const pagina = window.location.pathname.split("/").pop() || "index.html";

    // evitar duplicar página consecutiva
    const ultimo = sesion.historial[sesion.historial.length - 1];
    if (ultimo !== pagina) {
        sesion.historial.push(pagina);
    }

    // limitar historial a últimas 5 páginas
    if (sesion.historial.length > 5) {
        sesion.historial.shift();
    }

    sesion.ultimaActividad = new Date().toISOString();
    guardarSesion(sesion);

    console.log("Página registrada:", pagina);
    console.log("Historial:", sesion.historial);
}

// cerrar sesión
function cerrarSesion() {
    localStorage.removeItem("sesionUsuario");
    console.log("Sesión cerrada");
}

// ===============================
// INICIALIZACIÓN
// ===============================

document.addEventListener("DOMContentLoaded", () => {
    let sesion = obtenerSesion();

    if (!sesion) {
        // sesión automática simulada
        iniciarSesion("Invitado");
        sesion = obtenerSesion();
    }

    registrarLocalizacion();
});
