// 7 y 8
class Tarea {
  constructor(id, nombre, estado) {
    this.id = id;
    this.nombre = nombre;
    this.estado = estado;
  }

  mostrarDetalles() {
    console.log(`ID: ${this.id}, Nombre: ${this.nombre}, Estado: ${this.estado}`);
  }
}

class TareaImportante extends Tarea {
  constructor(id, nombre, estado, prioridad) {
    super(id, nombre, estado);
    this.prioridad = prioridad;
  }

  mostrarDetalles() {
    super.mostrarDetalles();
    console.log(`Prioridad: ${this.prioridad}`);
  }
}

export default {
  Tarea,
  TareaImportante,
}