const boton = document.getElementById("boton");
const resultado = document.getElementById("resultado");


boton.addEventListener("click", function () {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    let suma = a + b;
    resultado.innerHTML = "La suma es : " + suma;

})
