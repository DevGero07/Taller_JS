const productos = [
    {id: 1, producto: "mouse" },
    {id: 2, producto: "teclado" },
    {id: 3, producto: "pantalla" }
]
function buscarProducto(id) {
    return new Promise((resolve, reject) => {
        const producto = productos.find(p => p.id == id);
        if (producto) {
            resolve(producto);
        } else {
            reject(new Error("Producto no encontrado"));
        }
    });
}
async function getProducto(id){
    try{
        let producto = await buscarProducto(id);
        console.log(producto);
    }catch(error){
        console.error(error.message);
    }
}
getProducto(2);
getProducto(5);