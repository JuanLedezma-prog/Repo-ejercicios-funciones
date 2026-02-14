function verificarEdad(edad){
    if(edad>=18){
        alert("Eres mayor de edad");
    } else{
        alert("Eres menor de edad");
    }
}

let edad=prompt("Ingrese su edad: ");
edad=parseInt(edad);
verificarEdad(edad);