//PAra que cuando cargue el HTML se ejecute e JS
document.addEventListener ("DOMContentLoaded" , function(){


//Obtenemos los elementos del HTML en nuestra sección de BIENVENIDA de los elementos que hemos añadido (PARTE 1)
const mensaje = document.getElementById("mensajeBienvenida");
const input = document.getElementById("nombre");
const boton = document.getElementById("boton");
// Utilizamos const porque son elementos del JS que no cambiarán
//Hemos realizado estas funciones para que en el apartado 3 y 4 pueda actualizarse el nombre del viajero/a, ya que si lo hacia de diferente forma este nombre no se actualizaba, por lo que hemos hecho unos ajustes

   // Esta función devuelve (posteriormente, apartado 3 y 4) el nombre ingresado. Si está vacío, "viajero/a".
  function nombreActual() {
    return (input && input.value !== "") ? input.value : "viajero/a";
  }

//Esta función sirve para cuando se salude no se pueda dejar el parámetro en blanco cuando se de a enviar, es como un required pero sin tener que añadir un formulario
  function saludar() {
    if (input.value === "") { 
      input.reportValidity(); 
      return; 
   }
   //Obtenemos lo que el usuario escribió como su nombre y lo mostramos como un nuevo mensaje
    mensaje.textContent = "¡Hola " + input.value + "! disfruta de nuestra página de viajes";
    // Al poner nombre, actualizamos la parte del nombre dodne aparece en el sorteo
    actualizarResultadoSorteo();
  }
//Cuando el usuario haga click en el botón se ejecutará la función, es decir se cambiará el nombre en el apartado 3 y 4:
  boton.addEventListener("click", saludar);

                                                            //
                                                            //PARTE 2: CARRUSEL
                                                            //

//Ponemos los destinos en forma de array con su nombre:  ***ES IMPORTANTE EL ORDEN**********
const destinos = ["Tokyo", "Santorini", "Moscú", "Londres", "India", "Florencia"];

//enlazamos los arrays con las imagenes
const imagenes = [
   "imagen/tokyo.jpg",
   "imagen/Santorini.jpg",
   "imagen/rusia.jpg",
   "imagen/londres.jpg",
   "imagen/india.jpg",
   "imagen/florencia.jpg"
]
//Ponemos un indice que marque la posición visible del carrousel para posteriormente añadir o restar posiciones dependiendo de si se adeltnata o atrasa la imagen
let indice=0;

//Ponemos el valor de los precios
const precios = [700, 800, 500, 300, 600, 400];
 
//Ahora establecemos los elementos del carrusel
const imgDestino = document.getElementById("imgDestino");
const nombreDestino = document.getElementById("nombreDestino");
const precioDestino = document.getElementById("precioDestino");
const contadorDestino = document.getElementById("contadorDestino");
const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");

//Ahora vamos a crear la función donde se va actualizando la información que vamos seleccionando
function mostrarDestino(){
imgDestino.src = imagenes[indice];
imgDestino.alt = destinos[indice];
nombreDestino.textContent = destinos[indice];
precioDestino.textContent = "Precio: " +precios[indice] + "€";
contadorDestino.textContent = "Destino " + (indice + 1) + " de " +destinos.length;
}
//Configurar los botones de anterior y siguiente

botonAnterior.addEventListener ("click", function() {
   indice = (indice - 1 + destinos.length) % destinos.length;
   mostrarDestino();
});
botonSiguiente.addEventListener ("click",  function() {
   indice = (indice + 1 ) % destinos.length;
   mostrarDestino();
});
//Poner el incio
mostrarDestino();




                                                            //
                                                            //PARTE 3: VISITAS + SORTEO
                                                            //

const contadorVisitas = document.getElementById("contadorVisitas");
const resultadoSorteo = document.getElementById("resultadoSorteo");

//Guardamos la cantidad de visitas en el localStorage, que es una propiedad del navegador que nos permite guardar datos independientemente cerremos el navegador
let visitas = localStorage.getItem("visitas"); //Obtenemos las visitas

if (!visitas) {
   visitas = 1; 
}else {
   visitas = parseInt(visitas) + 1; //Aqui convertimos la variable visitas en un numero entero para empezar a contabilizar, si nunca ha habido visitas y se mete la primera vez se contabiliza como uno sino se suma 1 cadavez que entremos
}
//aqui "guardamos" las visitas para posteriormente reflejarlas en el mensaje de textContent
localStorage.setItem("visitas", visitas);
contadorVisitas.textContent = "Número de visita: " + visitas; // Asociamos el contador de visitas con el número de visitas guardado en el paso anterior


// Parte del sorteo: PARTE 4 //
const numeroAleatorio = Math.floor(Math.random() * visitas) +1; //establecemos el número aleatorio (sumamos uno porque cuenta desde 0)

const haGanado = (visitas > 1000 && numeroAleatorio === visitas); //Si el usuario ha realizado más de 1000 visitas y coincide con el numero aleatorio el usuario habrá ganado el premio

//Ahora hacemos la función para ir actualizando el nombre de viajero por el nombre que hemos cambiado además de añadir un mensaje dependiendo de si ha ganado o no el sorteo
  function actualizarResultadoSorteo() {
    const nombre = nombreActual(); // aquí tomamos el nombre ACTUAL (el que hemos cambiado con el input.value) y lo relacionamos para posteriormente poder trabajar con el
    if (haGanado) {
      //Enlazamos el precio original (nuevo parametro) con el precio del indice del carrusel
      const precioOriginal = precios[indice];
      //Hacemos el descuento del precioFinal a partir del precio original
      const precioFinal = (precioOriginal * 0.85);
      resultadoSorteo.textContent =
        "¡Enhorabuena " + nombre + "! Has ganado un 15% de descuento en tu viaje a " +
        destinos[indice] + ". Precio original: " + precioOriginal + "€ — Precio final: " + precioFinal + "€";
    } else {
      resultadoSorteo.textContent =
        "Lo sentimos " + nombre + ", esta vez no has tenido premio. ¡Sigue viajando con nosotros!";
    }
  }

  // Actualizamos el sorteo al entrar (saldrá “viajero/a” hasta que escribas el nombre)
  actualizarResultadoSorteo();

})