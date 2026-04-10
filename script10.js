const boton = document.getElementById("boton");
const resultado = document.getElementById("resultado");

const rojo = document.getElementById("rojo");
const naranja = document.getElementById("naranja");
const verde = document.getElementById("verde");

const luces = [rojo, naranja, verde];
const textos = ["Stop", "Atención", "Adelante"];

let estado = 0;

boton.addEventListener("click", function() {

    
    estado = (estado + 1) % 3;

    
    document.getElementById("rojo").style.opacity = "0.3";
    document.getElementById("naranja").style.opacity = "0.3";
    document.getElementById("verde").style.opacity = "0.3";

    if (estado == 0) {
        document.getElementById("rojo").style.opacity = "1";
    } else if (estado == 1) {
        document.getElementById("naranja").style.opacity = "1";
    } else {
        document.getElementById("verde").style.opacity = "1";
    }

    resultado.innerHTML = textos[estado];

});