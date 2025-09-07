const listaTareas = {
  tareas: [
    { id: 1, titulo: "Entregar práctica 3", descripcion: "Subir repo a GitHub y enviar enlace", completada: false },
    { id: 2, titulo: "Ir al gimnasio", descripcion: "Pierna: prensa y sentadillas hack", completada: true },
    { id: 3, titulo: "Regar árboles del proyecto", descripcion: "Plantar y regar 10 árboles en el desvío", completada: false }
  ],
  marcarCompletada(id) {
    const tarea = this.tareas.find(t => t.id === id)
    if (!tarea) return false
    tarea.completada = true
    return true
  },
  obtenerPendientes() {
    return this.tareas.filter(t => !t.completada)
  },
  agregarTarea(titulo, descripcion) {
    const nuevoId = this.tareas.length ? Math.max(...this.tareas.map(t => t.id)) + 1 : 1
    this.tareas.push({ id: nuevoId, titulo, descripcion, completada: false })
    return nuevoId
  }
}

console.log(listaTareas.tareas)
console.log(listaTareas.obtenerPendientes())
listaTareas.marcarCompletada(1)
console.log(listaTareas.obtenerPendientes())
const idNueva = listaTareas.agregarTarea("Estudiar para parcial", "Repasar derivadas y teoremas")
console.log(idNueva)
console.log(listaTareas.tareas)

