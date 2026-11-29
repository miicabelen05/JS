const saludo = "¡Bienvenido/a a NUA DECO!";
alert(saludo);

const nombre = prompt("¿Cuál es tu nombre?");
const ciudad = prompt("¿En qué ciudad te encuentras?");

const mensaje = "Hola " + nombre + ", gracias por visitar nuestra tienda en " + ciudad + ".";
alert(mensaje);

const producto = "Portavelas";
const precio = 8500;

const cantidadIngresada = prompt("¿Cuántos portavelas deseas comprar?");
const cantidad = parseInt(cantidadIngresada);

let total = 0;
total = precio * cantidad;

const resumen =
    "RESUMEN DEL PEDIDO\n" +
    "Cliente: " + nombre + "\n" +
    "Ciudad: " + ciudad + "\n" +
    "Producto: " + producto + "\n" +
    "Precio unitario: $" + precio + "\n" +
    "Cantidad: " + cantidad + "\n" +
    "Total: $" + total;

console.log(resumen);
alert(resumen);
