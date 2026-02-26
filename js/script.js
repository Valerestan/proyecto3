//Ejercicio 1
function ejecutar() {
  /*Prueba unitaria 1
  console.log("Hola Sena")*/
  let respuesta = document.getElementById("respuesta");
  respuesta.innerHTML = `<li>Café</li>`;
}

//Ejercicio 2 - Investigación: A = PI * R ^ 2

function calculo(R) {
  return Math.PI * R ** 2;
}

function calcularArea() {
  /*Prueba unitaria 2
  console.log("Hola desde js");*/Ñ

  let radio = document.getElementById("radio").value;
  let resultado = document.getElementById("resultado");
  let area = calculo(radio);

  if (radio <= 0) {
    resultado.innerHTML = "Por favor ingrese un número positivo para el radio.";
  } else {
    let area = calculo(radio);
    resultado.innerHTML = `El área del círculo es: ${area}`;
  }

  /*Prueba unitaria 3
  console.log(`El área del círculo es: ${area}`);*/
}
/*let prueba = calculo(5);
console.log(`El área del círculo es: ${prueba}`);*/
