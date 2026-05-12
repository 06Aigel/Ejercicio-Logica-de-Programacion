# Lógica de Programación 3 - Factorial

## 📌 Descripción
Este proyecto consiste en crear un programa en JavaScript que calcule el factorial de un número ingresado por el usuario.

El programa:
- Solicita un número mediante `prompt`.
- Valida que el dato ingresado sea numérico.
- Calcula el factorial usando un ciclo `for`.
- Muestra el resultado en consola y en el DOM.

---

## 🚀 Tecnologías utilizadas
- HTML5
- JavaScript

---

## 📂 Estructura del proyecto
```bash
logica-programacion-3/
│
├── index.html
├── script.js
└── README.md
```

---

## ▶️ Cómo ejecutar el proyecto

1. Clona este repositorio:
```bash
git clone https://github.com/tu-usuario/logica-programacion-3.git
```

2. Abre la carpeta del proyecto.

3. Ejecuta el archivo `index.html` en tu navegador.

---

## 💻 Código principal

```javascript
let numero;

do {
    numero = prompt("Ingresa un número para calcular su factorial:");

    numero = Number(numero);

    if (isNaN(numero) || numero < 0) {
        alert("Error: debes ingresar un número válido mayor o igual a 0");
    }

} while (isNaN(numero) || numero < 0);

let factorial = 1;

for (let i = 1; i <= numero; i++) {
    factorial *= i;
}

console.log(`El factorial de ${numero} es: ${factorial}`);
```

---

## 🧮 Ejemplos

### Entrada:
```text
5
```

### Resultado:
```text
120
```

---

### Entrada:
```text
6
```

### Resultado:
```text
720
```

---

## 📖 ¿Qué es el factorial?

El factorial de un número es el producto de todos los números enteros positivos desde 1 hasta ese número.

Ejemplo:

```text
4! = 1 × 2 × 3 × 4 = 24
```

---

## 👨‍💻 Autor
Angel Arturo Juárez Molina

Proyecto realizado para práctica de lógica de programación en JavaScript.