// MODELO: encargado de obtener datos del JSON

export async function cargarUsuarios() {
    const respuesta = await fetch("usuarios.json");
    const datos = await respuesta.json();
    return datos;
}
