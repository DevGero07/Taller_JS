class Tarea{
    constructor(titulo, estado){
        this.titulo = titulo;
        this.estado = estado;
    }
    toggleEstado(){
        this.estado = this.estado === 'pendiente' ? 'completada' : 'pendiente';
    }
}
let tarea = new Tarea('Comprar leche', 'pendiente');
console.log(`Tarea Sin Toggle: ${tarea.titulo}, Estado: ${tarea.estado}`);

tarea.toggleEstado();

console.log(`Tarea Con Toggle: ${tarea.titulo}, Estado: ${tarea.estado}`);