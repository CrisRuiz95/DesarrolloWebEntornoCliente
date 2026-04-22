//PAra que cuando cargue el HTML se ejecute el JS
document.addEventListener ("DOMContentLoaded" , function(){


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

//Como teniamos el problema de que las imagenes del carrusel no aparecian cuando salian los dialogos (aparecian una vez quitabamos las alertas en el explorador) hemos añadido lo siguiente:
 // Esperar a que TODO cargue (imágenes incluidas) y a que aparezca en el navegador
  window.addEventListener("load", () => {
    requestAnimationFrame(() => {
      // Aquí ya ha aparecido el carrusel, ahora vienen los diálogos
      lanzarDialogos();
    });
  });
function lanzarDialogos() {
  
const Bienvenida = document.getElementById("mensajeBienvenida");

//Abrimos el dialogo en la página web
let nombre = prompt("introduce tu nombre: ");
if (nombre == null) nombre =""; //Si el nombre está en blanco (no se introduce nombre) lo consideramos nulo

const mostrarNombre = (nombre !== "") ? nombre : "viajero/a"; //Si el nombre está vacío interpretará que el nombre es "viajero/a"
//Cambia el mensaje del h1 con el nombre introducido
Bienvenida.textContent = "Bienvenido " +mostrarNombre + "! a nuestra página de viajes.";


                                                            //
                                                            //PARTE 3: VISITAS
                                                            //
 //Establecemos las visitas como un parámetro en el explorador para que lo almacene aun cuando se recargue o se salga de la página                                                           
let visitas = localStorage.getItem("visitas");

if (visitas === null) { 
  visitas = 1; // Si no ha entrado nunca y entra la primera vez añadimos una visita
} else {
  visitas = parseInt(visitas) + 1; // si ya ha entrado antes, sumamos 1
}

localStorage.setItem("visitas", visitas); // guardamos el nuevo número
alert("Esta es tu visita número " + visitas + ", " + mostrarNombre + ".");



                                                            //
                                                            //PARTE 4: SORTEO
                                                            //

const numeroAleatorio = Math.random() + 1; //Sumamos más uno porque el número random engloba el 0

// Si las visitas son mayores de 1000 y el numero aleatorio es igual que el numero de las visitas se ganará el regalo
if (visitas > 1000 && numeroAleatorio === parseInt(visitas)) {
  const precioOriginal = precios[indice]; // precio del destino que se encuentra en el indice del carrusel
  const descuento = precioOriginal * 0.15; 
  const precioFinal = precioOriginal - descuento;

  alert(
    "¡Enhorabuena " + mostrarNombre + "!" + " Has ganado un 15% de descuento en tu viaje a " + destinos[indice] + "\n Precio original: " + precioOriginal + " €" +
    "\n Precio final: " + precioFinal + " €");
} else {
  alert(
    "Lo sentimos " + mostrarNombre + ", esta vez no has tenido premio. ¡Sigue viajando con nosotros!" );
}


}
})

