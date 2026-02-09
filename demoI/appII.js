"use strict"
//declarar variables globales y funciones
const mostrarSegundoPaso = () => {
    //crear la promesa
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const numAleatorio = Math.random();
            if (numAleatorio >=0.9){
                  resolve('Práctica Node.js');
            }else{
                reject('Práctica Node.js no realizada')
            }
            
        }, 1000);
    })

}
// function mostrarSegundoPasoI(){

// }

//main
try {
    console.log('Explicación Node.js');
    const mensaje= await mostrarSegundoPaso(); //llamada a función
    console.log(mensaje);
    console.log('Fin del taller');
} catch (error) {
    console.log(error);
}
