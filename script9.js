const boton = document.getElementById("boton");
const input = document.getElementById("texto");

boton.addEventListener("click", function(){
const lista = document.getElementById("lista");
const texto = input.value;
lista.innerHTML= lista.innerHTML + "<li>" + texto + "</li>"
input.value = ""




})