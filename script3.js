const boton = document.getElementById("boton");
const resultado = document.getElementById("resultado");
let contador = 0;
boton.addEventListener("click", function(){

    
    contador ++;
    resultado.innerHTML = contador;


})