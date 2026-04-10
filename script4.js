const boton = document.getElementById("boton");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", function(){

const ahora = new Date();
const hora = ahora.toLocaleTimeString();
resultado.innerHTML=hora;

})