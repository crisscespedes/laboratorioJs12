/*Comprueba si una edad almacenada en una variable es mayor de edad, es decir,
que su valor sea mayor o igual a 18 si es asi imprimes el texto eres mayor de edad 
caso contrario imprime el texto no eres mayor de edad 
*/
//Ejericio 1
/*
let edad = 15;
if(edad >= 18){
    console.log("Es mayor de edad");
}
else
    console.log("No eres mayor de edad");
*/
//Ejercicio 2
/*Dada una nota almacenadad en una variable, imprime su equivalente : 
*  >= 0, pero menor que 5, SUSPENSO
* >= 5, pero menor que 6, SUFICIENTE
* >= 6, pero menor que 7, BIEN 
* >= 7, pero menor que 9, NOTABLE
* >= 9, pero menor o igual a 10, SOBRESALIENTE
* En cualquier otro caso imprimir el texto : NOTA NO VALIDA
 */
/*
let nota = 7;
if(nota >=0 && nota < 5){
    console.log("SUSPENSO");
}
else if(nota >=5 && nota < 6){
    console.log("SUFUCIENTE");

}
if(nota >=6 && nota < 7 ){
    console.log("BIEN");
}

else if(nota >=7 && nota < 9){
    console.log("NOTABLE")
}
else if(nota >=9 && nota <= 10 ){
    console.log("SOBRESALIENTE");
}
else 
    console.log("NOTA INVALIDA");

*/
//Ejercicio 3 
/*Existend dos variables una con un nombre y otra con un apellido. Primero se ha de comprobar
el nombre, si es igual a Daniel, se comprueba el apellido, si es igual a Ramos, se imprime
por pantalla el texto nombre y apellido correcto. En caso de que el nombre sea Daniel, pero el apellido
no sea Ramos, se imprime por pantalla : Apellido incorrecto. En caso que el nombre no sea Daniel, se imprime por 
pantalla el texto usuario desconocido 
 */
/*
let nombre = "Fabio";
let apellido = "Ramos";
if(nombre == "Daniel"){
    if(apellido == "Ramos")
    console.log("Nombre y apellidos correctos");
}
if(nombre == "Daniel"){
    if(apellido !== "Ramos"){
    console.log("Apellido Incorrecto");
    }
    
}
else
    console.log("Usuario desconocido");
*/

/*
Ejercicio 4
DADA UNA LISTA con diferntes notas se debe imprimir la mas baja y la mas alta 
notas = [4.5, 9, 3.2, 1.5, 6.4, 7.2] */
/*
let notas = [4.5, 9, 3.2, 1.5, 6.4, 7.2]
let mayor = notas[0];
let menor = notas[0];
for(let nota of notas){
    if(nota > mayor){
        mayor = nota;
    }
    if(nota < menor){
        menor = nota;
    }

}
console.log(`Nota mayor : ${mayor}`);
console.log(`Nota menor: ${menor}`);
*/

/*Ejercicio 5
Comprobar si la fruta cereza se encuentra en una lista de frutas. En caso afirmativo, imprimir
por pantalla el texto Cereza SÍ está en la lista. En caso contrario, imprimir por
pantalla el texto Cereza NO está en la lista.
 */
/*
let frutas = ["manzana", "pera", "piña", "kiwi", "melocotón", "cereza","uva", "aguacate"]

let cereza = false;

for(let fruta of frutas){
    if(fruta == "cereza"){
        cereza = true;
    }
}
if(cereza){
    console.log("Cereza si esta en la lista");
}
else{
    console.log("Cereza no esta en la lista");
}
*/
//Ejercicio 6
//Dada una lista con nombre y dos apellidos, imprime solo los dos apellidos utilizando índices. //
/*
let x = ["Julio","González","Martín"];
console.log(x[1]);
console.log(x[2]);
*/
/*
let x = ["Julio","González","Martín"];
for(const palabra of x){
    if(palabra !== x[0]){
        console.log(palabra)
    }
}
*/
/*Ejercicio 7
Utilizando rangos, suma el valor de todos los números pares desde el 2 (inclusive) hasta el 100
(inclusive). */
/*
let suma = 0;
for(let i = 0;i<=100;i++){
    if(i % 2 == 0){
        suma += i;
    }
}
console.log(suma);
*/
/*
let suma = 0;
for(let i = 2;i<=100;i+=2){
    suma += i;
}
console.log(suma);
*/
/*Ejercicio 8
Imprimir la tabla de multiplicar de un número almacenado en una variable utilizando rangos. La
salida para el número 5 sería:
5 * 1 = 5
5 * 2 = 10*/
/*
let tabla = 5;
for(let i = 1;i<=10;i++){
    console.log(`${tabla} * ${i} = ${tabla*i}`);
    
}
*/
/*Ejercicio 9
Utilizando un bucle for, imprimir todos los elementos de una lista. */
/*
let frutas = ["manzana", "pera", "piña", "kiwi", "melocotón", "cereza",
"uva", "aguacate"];
for(let fruta of frutas){
    console.log(fruta);
}
*/
/*
let frutas = ["manzana", "pera", "piña", "kiwi", "melocotón", "cereza",
"uva", "aguacate"];
for(let i =0;i<8;i++){
    console.log(frutas[i]);
}
*/
/*Ejercicio 10
Utilizando un bucle while, imprimir todos los elementos de una lista. */
/*
let frutas = ["manzana", "pera", "piña", "kiwi", "melocotón", "cereza",
"uva", "aguacate"];
let i = 0;
while (i<8) {
    console.log(frutas[i]);
    i++;
}
*/
/*Ejercicio 11
Utilizando un bucle for, imprimir cada uno de los caracteres de una cadena de texto por
separado. */
/*
let x = "HOLA";
for(let i= 0;i<4;i++){
    console.log(x[i]);
}
*/
/*Ejercicio 12
Utilizando bucles for, imprimir el siguiente dibujo:
*
**
***
****
*****
****
***
**
* 

*/

let columna = 5;
for(let i = 1;i<=columna;i++){
    let fila = "";  
    for(let j = 0;j<i;j++){
        fila += " *";
    }
    console.log(fila);
}
let c = 4;
for(let i = 0;i<c;i++){
    let fila = "";  
    for(let j = 4;j>i;j--){
        fila += " *";
    }
    console.log(fila);
}   
  


    
