function Describir(usuario) {
  return `El usuario ${usuario.nombre} tiene el rol de ${usuario.rol}.`;
}
const usuario = {
  nombre: `Ana`,
  rol: `administrador`,
};

console.log(Describir(usuario));