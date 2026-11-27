let bienvenida = document.querySelector("#bienvenida");
let cerrarSesion = document.querySelector("#cerrarSesion");
let formAprendiz = document.querySelector("#formAprendiz");
let tablaAprendices = document.querySelector("#tablaAprendices");
let mensajeAprendiz = document.querySelector("#mensajeAprendiz");

let usuario = JSON.parse(
    localStorage.getItem("usuarioActivo")
);

if (!usuario) {
    window.location.href = "index.html";
} else {
    bienvenida.textContent = usuario.nombre;
}

cerrarSesion.addEventListener("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";
});

const camposAprendiz = [
    "nombres",
    "apellidos",
    "tipoDocumento",
    "numeroDocumento",
    "fechaNacimiento",
    "genero",
    "correo",
    "telefono",
    "direccion",
    "ciudad",
    "programa",
    "ficha",
    "jornada",
    "fechaIngreso",
    "observaciones",
    "aceptaTratamiento"
];

function obtenerAprendices() {
    return JSON.parse(localStorage.getItem("aprendices")) || [];
}

function mostrarAprendices() {
    let aprendices = obtenerAprendices();
    tablaAprendices.textContent = "";

    aprendices.forEach(function (aprendiz, indice) {
        let fila = document.createElement("tr");

        camposAprendiz.forEach(function (campo) {
            let celda = document.createElement("td");
            celda.textContent = aprendiz[campo];
            fila.appendChild(celda);
        });

        let celdaAcciones = document.createElement("td");
        let botonEliminar = document.createElement("button");
        botonEliminar.type = "button";
        botonEliminar.textContent = "Eliminar";
        botonEliminar.dataset.indice = indice;
        celdaAcciones.appendChild(botonEliminar);
        fila.appendChild(celdaAcciones);
        tablaAprendices.appendChild(fila);
    });
}

formAprendiz.addEventListener("submit", function (event) {
    event.preventDefault();
    mensajeAprendiz.textContent = "";

    let datosFormulario = new FormData(formAprendiz);
    let aprendiz = {};

    camposAprendiz.forEach(function (campo) {
        aprendiz[campo] = String(datosFormulario.get(campo) || "").trim();
    });

    if (camposAprendiz.some(function (campo) {
        return aprendiz[campo] === "";
    })) {
        mensajeAprendiz.textContent = "Completa todos los campos y acepta el tratamiento de datos.";
        return;
    }

    const validarTexto = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s'-]+$/;
    const validarDocumento = /^[0-9]{5,15}$/;
    const validarCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const validarTelefono = /^\+?[0-9\s()-]{7,20}$/;
    const validarFicha = /^[0-9]{1,15}$/;

    if (!validarTexto.test(aprendiz.nombres) ||
        !validarTexto.test(aprendiz.apellidos) ||
        !validarDocumento.test(aprendiz.numeroDocumento) ||
        !validarCorreo.test(aprendiz.correo) ||
        !validarTelefono.test(aprendiz.telefono) ||
        !validarTexto.test(aprendiz.ciudad) ||
        !validarTexto.test(aprendiz.programa) ||
        !validarFicha.test(aprendiz.ficha)) {
        mensajeAprendiz.textContent = "Revisa los nombres, documento, correo, teléfono, ciudad, programa y ficha.";
        return;
    }

    let aprendices = obtenerAprendices();
    aprendices.push(aprendiz);
    localStorage.setItem("aprendices", JSON.stringify(aprendices));
    formAprendiz.reset();
    mostrarAprendices();
    mensajeAprendiz.textContent = "Aprendiz registrado correctamente.";
});

tablaAprendices.addEventListener("click", function (event) {
    if (event.target.tagName !== "BUTTON") {
        return;
    }

    let aprendices = obtenerAprendices();
    aprendices.splice(Number(event.target.dataset.indice), 1);
    localStorage.setItem("aprendices", JSON.stringify(aprendices));
    mostrarAprendices();
});

mostrarAprendices();
