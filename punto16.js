let tareas = [];

function crearTarea(nombre){
    const tarea = {
        nombre: nombre,
        estado: 'pendiente'
};
    tareas.push(tarea);
    return tarea;
}
function leerTareas(){
    return tareas;
}

function actualizarTarea(nombre, nuevoEstado){
    const tarea = tareas.find(t => t.nombre === nombre);
    if(tarea){
        tarea.estado = nuevoEstado;
        return tarea;
    }
    return null;
};
function eliminarTarea(nombre){
    const indice = tareas.findIndex(t => t.nombre === nombre);
    if(indice !== -1){
        return tareas.splice(indice, 1)[0];
    }
    return null;
}


let t1 = crearTarea('Comprar leche');
let t2 = crearTarea('Estudiar JavaScript');
console.log("Tareas:", leerTareas());

console.log( "Tarea actualizada:",actualizarTarea('Comprar leche', 'completada'));

console.log("Eliminar Tarea:", eliminarTarea('Estudiar JavaScript'));