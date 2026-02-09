"use strict" //obliga a declarar variables

/**
 * Función que crea y retorna una promesa.
 * Simula una operación asíncrona que se resuelve o se rechaza
 * después de 1.5 segundos, según un valor aleatorio.
 * @function promesaSaludo
 * @returns {Promise<string>} Promesa que se resuelve o rechaza con un mensaje
 */
const promesaSaludo = () => {
    return new Promise((resolve, reject) => {

        // Simula una espera de 1500 ms
        setTimeout(() => {

            const valido = Math.random(); //genera número aleatorio entre 0 y 1

            // Resuelve o rechaza la promesa según la condición
            if (valido > 0.5) {
                resolve('Promesa aceptada');
            } else {
                reject('Promesa rechazada');
            }

        }, 1500);
    });
};

/**
 *
 * @description Ejecuta la promesa usando async/await.
 * @function ejecutarPromesa
 * 
 */
const ejecutarPromesa = async () => {
    try {
       
        console.log('Inicio');
        
        const mensaje = await promesaSaludo();// Espera el resultado de la promesa

        console.log(mensaje);  // Muestra el resultado si la promesa fue resuelta

    } catch (error) {
       console.log(error); //captura y muestra el error si la promesa fue rechazada
    }

    console.log('Fin'); // Se ejecuta siempre al finalizar la función
};

/**
 * Punto de entrada del programa.
 * Este mensaje se muestra inmediatamente al ejecutar el archivo.
 */
console.log('Mi primer programa en Node.js');

// Llamada a la función principal
ejecutarPromesa();
