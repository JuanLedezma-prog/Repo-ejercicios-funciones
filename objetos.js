persona={
    nombre:`juan`,
    apellido:`araujo`,
    edad:22
};
console.log(persona.nombre)

persona.nombre="Jose"
console.log(persona.nombre);

empresa={
    nombre:`gledez`,
    direccion:`Timbio`,
    nit:`123456789`,
    numeroEmpleados:17,
    numeroEmpresa:3206638701,
}
console.log(`${empresa.nombre} ${empresa.direccion}`);

function promedio(estudiantes){
    let p=0;
    p=((estudiantes.nota1+estudiantes.nota2)/2);
    console.log(`El promedio de ${estudiantes.nombre} es: ${p}`);
    return p;
};
estudiante={
    nombre:`Juan`,
    nota1:3,
    nota2:2,
}
promedio(estudiante);