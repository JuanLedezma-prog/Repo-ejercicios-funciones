let numeros=[1,2,3,4,5];
console.log(numeros);
console.log(numeros.length);
/* ver dato 3 */
console.log(numeros[2]);
/* agregar un dato al final del arreglo sin push */
numeros[5]=6;
/* verificar */
console.log(numeros);
/*adicionar un nuevo dato con push */
numeros.push(10);
/* verificar */
console.log(numeros);
/* eliminar el ultimo dato del arreglo */
numeros.pop();
/* verificar */
console.log(numeros);

/*adicionar un nuevo elemento al inicio del arreglo */
numeros.unshift(20);
/* verificar */
console.log(numeros);
/*modificar el primer elemento del arreglo */
numeros[0]=0;
/* verificar */
console.log(numeros);
/* eliminar el primer elemento del arreglo */
numeros.shift();
/* verificar */
console.log(numeros);
/*buscar un elemento en el arreglo  includes*/
let buscarDoce=numeros.includes(12);
console.log(buscarDoce);
let buscar6=numeros.includes(6);
console.log(buscar6);
