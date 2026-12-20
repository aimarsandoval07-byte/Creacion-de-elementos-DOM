let formulario = document.getElementById("formulario-grupo");
let nombre = document.getElementById("nombre-grupo");
let estilo = document.getElementById("estilo-grupo");
let mensaje = document.getElementById("mensaje");
let contador = document.getElementById("contador");
let lista = document.getElementById("lista-grupos");
let resaltar = document.getElementById("btn-resaltar");
let limpiar = document.getElementById("btn-limpiar");
let titulo = document.getElementById("titulo");


function anadirGrupo(nombreGrupo, estiloGrupo) {
    let grupo = document.createElement("li");
    grupo.textContent = nombreGrupo + " (" + estiloGrupo + ")";
    lista.appendChild(grupo);
}


anadirGrupo("Kortatu", "Punk");
anadirGrupo("Zea Mays", "Rock");
anadirGrupo("Esne Beltza", "Folk");

contador.textContent = "Total de grupos: " + lista.children.length;


formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nombreGrupo = nombre.value.trim();
    let estiloGrupo = estilo.value;

    if (nombreGrupo === "") {
        mensaje.textContent = "Debes escribir un nombre de grupo";
        mensaje.style.color = "red";
    } else {
        anadirGrupo(nombreGrupo, estiloGrupo);

        nombre.value = "";

        contador.textContent = "Total de grupos: " + lista.children.length;

        mensaje.textContent = "Grupo añadido correctamente";
        mensaje.style.color = "green";
    }
});


resaltar.addEventListener("click", function() {
    if (titulo.className === "destacado") {
        titulo.className = "";
    } else {
        titulo.className = "destacado";
    }
});


limpiar.addEventListener("click", function() {
    lista.innerHTML = "";
    contador.textContent = "Total de grupos: 0";
    mensaje.textContent = "";
});