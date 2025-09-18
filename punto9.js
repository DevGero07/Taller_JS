const sumar = (a,b) => a + b
const restar = (a,b) => a-b
const multiplicar = (a,b) => a*b

function operar(a, b, callback){
    return callback(a,b)
}
console.log(operar(5,6 ,sumar));
console.log(operar(5,6,restar));
console.log(operar(5,6,multiplicar));



