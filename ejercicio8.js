function calcularPromedio(n1,n2,n3){
    let promedio=(n1+n2+n3)/3;
    alert(`Su promedio es ${promedio}`);
}

n1=prompt('Ingrese un numero: ');
n2=prompt('Ingrese un numero: ');
n3=prompt('Ingrese un numero: ');

n1=parseFloat(n1);
n2=parseFloat(n2);
n3=parseFloat(n3);

calcularPromedio(n1,n2,n3);