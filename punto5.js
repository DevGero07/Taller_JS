const configuracion = {
    resolucion : "1920x1080",
    graficos : "Alto",
    audio : 100,
}

let configuracionCopia = {...configuracion, negrita: "Desactivada"}
console.log(configuracionCopia);

let valores = [];
function promedio (...valores) {
    const suma = valores.reduce((acum, n) => acum + n,0);
    return suma / valores.length;
}  
console.log(`Promedio = ${promedio(1,2,3,4)} `);