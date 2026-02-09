/**
 * Requisitos
 * 
 * 1. **Leer el archivo JSON** de forma asíncrona
 * 2. **Validar** que el archivo existe y contiene datos válidos
 * 3. **Calcular** el promedio de cada estudiante
 * 4. **Encontrar** al estudiante con mejor promedio
 * 5. **Mostrar** un resumen en consola
 * 6. **Manejar errores** 
 */


// Importar el módulo de sistema de archivos que permite su lectura
// con soporte para Promises
import { promises as fs } from 'fs';

/**
 * Función asíncrona que lee y procesa el archivo de alumnos
 * @returns {Object} Objeto con los datos del curso y alumnos
 */
const leerAlumnos = async() => {
  try {
    console.log('leyendo alumnos');
   
    // 1. Leer el archivo JSON de forma asíncrona
    // fs.readFile devuelve una Promise que se resuelve con el contenido del archivo
    // 'utf-8' especifica la codificación de caracteres
    const contenido = await fs.readFile("alumnos.json", 'utf-8');
   
    // 2. Parsear el contenido JSON (convertir texto a objeto JavaScript)
    const datos = JSON.parse(contenido);

    // 3. Validar que existan los datos necesarios
    // Verificar que el array de alumnos exista y no esté vacío
    if (!datos.alumnos || datos.alumnos.length === 0) {
      throw new Error('No se encontraron alumnos en el archivo');
    }
   
    // Retornar los datos parseados si todo está correcto
    return datos;
    
  } catch (error) {
    // Capturar cualquier error (archivo no encontrado, JSON mal formado, etc.)
    console.log(error);
  }
}

/**
 * Función que muestra los datos de los alumnos y calcula el mejor estudiante
 * @param {Object} datos - Objeto con información del curso y alumnos
 */
const mostrarDatos = (datos) => {
  // Objeto para almacenar el mejor promedio encontrado
  let mejorPromedio = {
    valor: -1,        // Iniciar en -1 para que cualquier promedio sea mayor
    alumno: ''        // Índice del alumno con mejor promedio
  }
  
  // Mostrar encabezado del sistema
  console.log('=== SISTEMA DE GESTIÓN DE ESTUDIANTES ===');
  console.log(`Curso: ${datos.curso}`);
  
  // Iterar sobre cada alumno en el array
  // forEach recibe el elemento (alumno) y su índice
  datos.alumnos.forEach((alumno, index) => {
    // Función que calcula el promedio de calificaciones del alumno actual
    const promedio = calcularPromedio(alumno.calificaciones);
    
    // Mostrar información del alumno
    console.log(`Alumno: ${alumno.nombre}`);
    //join es un método del array que une todos los elementos en una sola cadena de texto
   //y separándolos por el texto que se indique, en este caso por una coma y un espacio en blanco.
    console.log(`  Calificaciones: [${alumno.calificaciones.join(', ')}]`);
   
    console.log(`  Promedio: ${promedio.toFixed(2)}`); // toFixed(2) muestra 2 decimales
    
    // Comparar si este alumno tiene mejor promedio que el actual mejor
    if (promedio > mejorPromedio.valor) {
      mejorPromedio.valor = promedio;    // Actualizar el mejor promedio
      mejorPromedio.alumno = index;      // Guardar el índice del alumno
    }
  });
  
  // Mostrar el mejor estudiante
  // Acceder al alumno usando el índice guardado
  console.log(`🏆 Mejor estudiante: ${datos.alumnos[mejorPromedio.alumno].nombre} (${mejorPromedio.valor.toFixed(2)})`);
}

/**
 * Función que calcula el promedio de un array de calificaciones
 * @param {Array<number>} calificaciones - Array con las notas del alumno
 * @returns {number} El promedio calculado
 */
const calcularPromedio = (calificaciones) => {
  // reduce() recorre el array acumulando valores
  // Parámetros: (acumulador, valorActual) => operación
  // El 0 al final es el valor inicial del acumulador
  const suma = calificaciones.reduce((total, nota) => total + nota, 0);
  
  // Dividir la suma total entre la cantidad de calificaciones
  return suma / calificaciones.length;
}

// === PROGRAMA PRINCIPAL ===

// Llamar a la función asíncrona para leer los datos
// await espera a que se resuelva la Promise antes de continuar
const datos = await leerAlumnos();

// Mostrar los datos procesados en consola
mostrarDatos(datos);
