// Variable para guardar el número ingresado
let numero;

// Validar que el usuario ingrese un número
do {
    numero = prompt("Ingresa un número para calcular su factorial:");

    numero = Number(numero);

    if (isNaN(numero) || numero < 0) {
        alert("Error: debes ingresar un número válido mayor o igual a 0");
    }

} while (isNaN(numero) || numero < 0);

// Calcular factorial
let factorial = 1;

for (let i = 1; i <= numero; i++) {
    factorial *= i;
}

// Mostrar resultado
console.log(`El factorial de ${numero} es: ${factorial}`);
document.body.innerHTML += `<h2>El factorial de ${numero} es: ${factorial}</h2>`;