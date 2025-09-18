let tareas = [
    { id: 1, descripcion: "Comprar pan", completada: false },
    { id: 2, descripcion: "Lavar el auto", completada: true },
    { id: 3, descripcion: "Estudiar JavaScript", completada: false },
    { id: 4, descripcion: "Hacer ejercicio", completada: true }
]
let nuevaUl = document.createElement("ul");
for (let tarea of tareas) {
    let nuevoLi = document.createElement("li");
    nuevoLi.textContent = tarea.descripcion;
    nuevaUl.appendChild(nuevoLi);

    let nuevoBtn = document.createElement("button");
    nuevoBtn.textContent = "Eliminar";
    nuevoLi.appendChild(nuevoBtn);
    nuevoBtn.addEventListener("click", function() {
        nuevaUl.removeChild(nuevoLi);
    });
}
document.getElementById("root").appendChild(nuevaUl);