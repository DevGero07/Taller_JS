const descripcionNumero = (numero) => numero < 0 ? "Negativo" : numero === 0 ? "Cero" : "Positivo";

console.log(descripcionNumero(16));
console.log(descripcionNumero(-50));
console.log(descripcionNumero(0));
