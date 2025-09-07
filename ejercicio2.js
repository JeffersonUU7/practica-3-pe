const registroCalificaciones = {
  alumno: "Jeffer Requeño",
  materias: [
    { nombre: "Matemática I", nota: 8.5 },
    { nombre: "Programación I", nota: 9.2 },
    { nombre: "Diseño Web", nota: 8.0 },
    { nombre: "Pensamiento Estadístico", nota: 7.5 }
  ],
  calcularPromedio() {
    if (this.materias.length === 0) return 0
    const suma = this.materias.reduce((acc, m) => acc + m.nota, 0)
    return +(suma / this.materias.length).toFixed(2)
  },
  estadoAcademico() {
    const prom = this.calcularPromedio()
    if (prom >= 8.0) return "Aprobado con mérito"
    if (prom >= 6.0) return "Aprobado"
    return "Reprobado"
  },
  agregarMateria(nombre, nota) {
    this.materias.push({ nombre, nota: Number(nota) })
  }
}

console.log(registroCalificaciones.materias)
console.log(registroCalificaciones.calcularPromedio())
console.log(registroCalificaciones.estadoAcademico())
registroCalificaciones.agregarMateria("Física I", 8.7)
console.log(registroCalificaciones.calcularPromedio())
console.log(registroCalificaciones.estadoAcademico())
