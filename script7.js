const boton = document.getElementById("boton");
const resultado = document.getElementById("resultado");
let visible = true 

boton.addEventListener("click", function(){


if(visible){
    resultado.style.display="none";
    boton.innerHTML= "Mostrar";
    visible = false;
}else{
    resultado.style.display="";
    boton.innerHTML= "Ocultar"
    visible = true;
}


})