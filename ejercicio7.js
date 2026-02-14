function verificarNumero(numero){
    if (numero<0){
        alert('El numero es negativo');
    }
    else if (numero==0){
        alert('El numero es 0');
    }
    else {
        alert('El numero es positivo');
    }
}

numero=prompt('Ingrese un numero: ');
numero=Number(numero);
verificarNumero(numero);