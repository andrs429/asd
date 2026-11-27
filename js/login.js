let form = document.querySelector("#formLogin");
let correo = document.querySelector("#correo");
let password = document.querySelector("#password");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    
    let usuarioEncontrado = usuarios.find(function (usuario) {
        return usuario.correo.toLowerCase() === correo.value.trim().toLowerCase() &&
            usuario.password === password.value;
    });

    if (usuarioEncontrado) {

        
        localStorage.setItem(
            "usuarioActivo",
            JSON.stringify(usuarioEncontrado)
        );

        window.location.href = "inicio.html";

    } else {

        alert("Correo o contraseña incorrectos");

    }

});
