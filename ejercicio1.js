const perfilPersonal = {
  nombre: "Jeffer Requeno",
  edad: 18,
  carrera: "Ingeniería en Desarrollo de Software",
  direccion: {
    pais: "El Salvador",
    departamento: "San Miguel",
    municipio: "Moncagua",
    calle: "Avenida Principal",
    numero: 122
  },
  hobbies: ["bicicletear al amanecer", "coleccionar chips de juegos retro", "hacer chapoda"],
  redesSociales: {
    facebook: "jeffer.requeño",
    instagram: "@jefferdev",
    github: "jeffer-dev"
  },
  resumen() {
    return `${this.nombre}, ${this.edad} años, estudia ${this.carrera}. Hobbies: ${this.hobbies.join(", ")}.`;
  }
}

console.log(perfilPersonal.resumen())
console.log(perfilPersonal.direccion)
 