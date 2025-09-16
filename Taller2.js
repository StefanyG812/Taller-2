// Ejercicio 1: Tipos de variables//
let nombre = "Stefany"; 
console.log(nombre);
let edad = 25;
console.log(edad);
let GustaLaProgramacion = true;
GustaLaProgramacion = false;
console.log(GustaLaProgramacion);



// Ejercicio 2 Diferencias entre let, const y var//
let ciudad = "Bogotá";
console.log(ciudad);
ciudad = "Medellín";
console.log(ciudad); // let permite reasignar el valor de la variable

const pais = "Colombia";
console.log(pais);
pais = "Chile"; // const no permite reasignar el valor de la variable
console.log(pais);

var color = "Rojo";
console.log(color);
color = "Azul";
console.log("Antes deel bloque", color); // var permite reasignar el valor de la variable
{
    var color = "Dorado"; 
    console.log("Dentro del bloque", color);
}
console.log("Fuera del bloque", color); // el valor de color es "Dorado" porque var no respeta el bloque



// Ejercicio 3 If, else//
let numero = 18;
if (numero >= 18) {
    console.log("Eres mayor de edad");
} else {
    console.log("Eres menor de edad");
} 


// Ejercicio 4 Switch//
let dia = "lunes";

switch (dia) {
    case "lunes":
        console.log("Es lunes, inicio de semana");
        break;

    case "viernes":
        console.log("Es viernes, casi fin de semana");
        break;

    case "sábado":
    case "domingo":
        console.log("Es sábado o domingo, fin de semana");
        break;

    default:
        console.log("Es un día entre semana");
}



//Ejercicio 5 – Ciclo For
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Ejercicio 6 – Ciclo While
let Hola = 1;
while (Hola <= 10) {
    console.log(Hola);
    Hola++;
}