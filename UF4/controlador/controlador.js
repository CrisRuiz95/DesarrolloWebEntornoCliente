//cargamos desde el contralor el modelo y la vista
import { cargarUsuarios } from "../modelo/modelo.js";
import { mostrarUsuarios, mostrarUsuarioFiltrado } from "../vista/vista.js";

//Creamos un array con los usuarios
let usuarios = [];
//Detecta el click al pulsar el botón, ademas carga los usuarios desde el JSON y los muestra por pantalla
document.getElementById("btnCargar").addEventListener("click", async () => {
    usuarios = await cargarUsuarios();
    mostrarUsuarios(usuarios);
});
//Ordena el listado cuando detecta cambios en el select y lo muestra por pantalla
document.getElementById("ordenar").addEventListener("change", () => {
    const criterio = document.getElementById("ordenar").value;

    //Lo ordena alfabeticamente cuando es el nombre o el apellido y si es id lo ordena por menor a mayor comparandolo
    usuarios.sort((a, b) => {
        if (a[criterio] > b[criterio]) return 1;
        if (a[criterio] < b[criterio]) return -1;
        return 0;
    });

    mostrarUsuarios(usuarios);
});

//Captura el click en el botón de filtrar, lee el ID que el usuario escribió en el input buscando en el array de usuarios el que contenga ese ID asociado.
document.getElementById("btnFiltrar").addEventListener("click", () => {
    const idBuscado = parseInt(document.getElementById("filtroID").value.trim());

    const usuario = usuarios.find(u => u.id === idBuscado);

    mostrarUsuarioFiltrado(usuario);
});

//Detecta el click en el boton de filtrar, comprueba si el array de usuarios está vacío
document.getElementById("btnFiltrar").addEventListener("click", async () => {
    // Si aún no se han cargado los usuarios, los cargamos
    if (usuarios.length === 0) {
        usuarios = await cargarUsuarios();
    }
    //recoge el número introducido en el input y busca el usuario con ese ID
    const idBuscado = parseInt(document.getElementById("filtroID").value.trim());
    const usuario = usuarios.find(u => u.id === idBuscado);

    mostrarUsuarioFiltrado(usuario);
});
