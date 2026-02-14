function edadFutura(edad,años){
    let edadFutura=edad+años;
    alert(`En 10 años tendrás ${edadFutura} años`);
}
let edad=prompt("Ingrese su edad actual: ");
let años=10;
edad=parseInt(edad);
años=parseInt(años);
edadFutura(edad, años);