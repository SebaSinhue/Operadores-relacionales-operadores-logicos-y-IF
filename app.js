//Tarea
//Operadores relacionales

var comapara = 20 < 50;
console.log(comapara);

var compara2 = 20 <= 50;
console.log(compara2);

var compara3 = 20 >= 50;
console.log(compara3);

//Operadores logicos
var logico = false && false;
console.log(logico);

var logico2 = true || false;
console.log(logico2);

var logico3 = 20 == 10 || 8 > 3;
console.log(logico3);

//IF
// Cual es mayor, cual es menor y cual es igual

let num1 = parseInt(prompt("Ingresa tu primer numero:"))
let num2 = parseInt(prompt("Ingresa tu segundo numero:"))
let num3 = parseInt(prompt("Ingresa tu tercer numero:"))

//NUMEROS IGUALES
if (num1 == num2 && num2 == num3) {
    console.log("Todos los numeros son iguales");

    if (num1 > num2 && num1 > num3) {
        console.log("Tu numero mayor es: " + num1);
    } else {
        if (num2 > num1 && num2 > num3) {
            console.log("Tu numero mayor es: " + num2);
        } else {
            if (num3 > num1 && num3 > num2) {
                console.log("Tu numero mayor es: " + num3);
            }
        }
    }

    if (num1 < num2 && num1 < num3) {
        console.log("Tu numero menor es: " + num1);
    } else {
        if (num2 < num1 && num2 < num3) {
            console.log("Tu numero menor es: " + num2);
        } else {
            if (num3 < num1 && num3 < num2) {
                console.log("Tu numero menor es: " + num3);
            }
        } if (num1 == num2) {
            console.log("Tu numero ");
        }
    }
}
