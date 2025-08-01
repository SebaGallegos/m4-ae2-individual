/**
 * Ejercicio de gestión de tareas utilizando características
 * de ES6 de JavaScript.
 * 
 * @author Sebastián Gallegos Frías
 */


// 1
let nombreTarea = "Preparar la cena" ;
const estadoTarea = "pendiente";

// 2 y 3
let tareas = [];

const agregarTarea = (nombreTarea, estadoTarea = false) => {
  const tarea = {
    nombre: nombreTarea,
    estado: estadoTarea ? "completada" : "pendiente",
    id: tareas.length + 1 // porque en el enunciado 9 se pide el id, se asigna de inmediato acá
  };
  tareas.push(tarea);
}

agregarTarea("Preparar la cena");
agregarTarea("Hacer la compra", true);
agregarTarea("Lavar los platos", false);

// 4
const mostrarTareas = () => {
  if (tareas.length === 0) {
    console.log("No hay tareas.");
    return;
  }

  for (let i = 0; i < tareas.length; i++) {
    console.log(`Tarea ${i + 1}: ${tareas[i].nombre} - Estado: ${tareas[i].estado}`);
  }
}

mostrarTareas();

// 5
const TareaLiteral = {
  id: 1,
  nombre: "Estudiar programación orientada a objetos",
  estado: "pendiente"
}

// utilizar destructuring para extraer propiedades
const { id, nombre, estado } = TareaLiteral;
console.log(`ID: ${id}, Nombre: ${nombre}, Estado: ${estado}`);

// 6
// spread
const nuevaTarea = { id: 4, nombre: "Hacer ejercicio", estado: "pendiente" };
tareas = [...tareas, nuevaTarea];

mostrarTareas();

// rest operator para eliminar tareas multiples
const eliminarTareas = (...nombres) => {
  tareas = tareas.filter(t => !nombres.includes(t.nombre));
};

// creación de tareas para probar el rest
agregarTarea("Leer un libro", true);
agregarTarea("Escribir un artículo");
console.log("Tareas antes de eliminar:");
mostrarTareas();
// eliminar tareas 1 y 2
eliminarTareas("Leer un libro", "Escribir un artículo");
console.log("Tareas después de eliminar:");
mostrarTareas();

import Tarea from './Tareas.js';
import TareaImportante from './Tareas.js';

// 9

// uso de set para almacenar tareas completadas
const tareasCompletadas = new Set();

const completarTarea = (id) => {
  const tarea = tareas.find(t => t.id === id);
  if (tarea) {
    tarea.estado = "completada";
    tareasCompletadas.add(tarea.nombre);
    console.log(`Tarea completada: ${tarea.nombre}`);
  } else {
    console.log(`No se encontró la tarea con ID: ${id}`);
  }
}

const mostrarTareasCompletadas = () => {
  if (tareasCompletadas.size === 0) {
    console.log("No hay tareas completadas.");
    return;
  }

  console.log("Tareas completadas:");
  tareasCompletadas.forEach(tarea => console.log(tarea));
}

completarTarea(1);
completarTarea(2);
mostrarTareasCompletadas();

// uso de map para almacenar tareas
const tareasMap = new Map();

tareas.forEach(tarea => {
  tareasMap.set(tarea.id, tarea.nombre);
});

console.log("Tareas almacenadas en Map:");
tareasMap.forEach((nombre, id) => {
  console.log(`ID: ${id}, Nombre: ${nombre}`);
});

// 10

// uso de generador para iterar sobre las tareas
function* iterarTareas() {
  for (let i = 0; i < tareas.length; i++) {
    yield { indice: i + 1, tarea: tareas[i] };
  }
}

const generadorTareas = iterarTareas();
console.log("Iterando sobre las tareas:");
for (const { indice, tarea } of generadorTareas) {
  console.log(`Tarea ${indice}: ${tarea.nombre} - Estado: ${tarea.estado}`);
}

// 11

// uso de async/await para cargar tareas
const cargarTareasAsync = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(tareas);
    }, 1000); // simula una carga de 1 segundo
  });
}

const mostrarTareasAsync = async () => {
  const tareasCargadas = await cargarTareasAsync();
  console.log("Tareas cargadas:");
  tareasCargadas.forEach(tarea => {
    console.log(`ID: ${tarea.id}, Nombre: ${tarea.nombre}, Estado: ${tarea.estado}`);
  });
}

mostrarTareasAsync();