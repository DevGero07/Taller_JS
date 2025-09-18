let Productos = [
    {id: 1, nombre: "Camisa", precio: 20},
    {id: 2, nombre: "Pantalón", precio: 30},
    {id: 3, nombre: "Zapatos", precio: 50}
];

let Carrito = [];

const agregarAlCarrito = (idProducto) => {
    let producto = Productos.find(p => p.id === idProducto);

    if (!producto) {
        console.log("Producto no encontrado");
        return;
    }

    let existe = Carrito.some(p => p.id === idProducto);
    if (existe) {
        console.log("El producto ya está en el carrito");
    } else {
        Carrito.push(producto);
        console.log("Producto agregado:", producto.nombre);
    }
};

const mostrarCarrito = () => {
    console.log("Carrito de compras:");
    let total = 0;

    Carrito.forEach(item => {
        console.log(`${item.nombre} ($${item.precio})`);
        total += item.precio;
    });

    console.log("Total:", total);
};

agregarAlCarrito(1); 
agregarAlCarrito(3); 
agregarAlCarrito(1); 
mostrarCarrito();
