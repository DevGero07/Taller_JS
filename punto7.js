let productos = [
    {nombre: "Mouse", precio:25},
    {nombre: "Monitor", precio: 200},
    {nombre: "Teclado", precio: 60}
]
productos.sort((a,b) => a.precio - b.precio) 
console.log(productos);
