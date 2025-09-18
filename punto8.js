let usuarios = [
    {id: 1, nombre: "Jhojan"},
    {id: 2, nombre: "Andres"},
    {id: 3, nombre: "Juan"},
    {id: 4, nombre: "Pedro"},
    {id: 5, nombre: "Paula"}
]
let id2 = usuarios.find((a) => a.id === 2) || {};
console.log(id2);
