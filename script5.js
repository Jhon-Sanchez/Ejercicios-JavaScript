const boton = document.getElementById("boton");
const resultado = document.getElementById("resultado");
const input = document.getElementById("nombre");

boton.addEventListener("click", function () {
    const valor = input.value

    resultado.innerHTML = "¡Hola, " + valor + "!";

})