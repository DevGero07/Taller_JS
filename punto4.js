const curso = {
    titulo : "JavaScript",
    duracion: 40,
    temas: ["Funciones", "Objetos", "Asincronía"] 
};
let {titulo, duracion, temas:[a]} = curso;
console.log(titulo, duracion, a);