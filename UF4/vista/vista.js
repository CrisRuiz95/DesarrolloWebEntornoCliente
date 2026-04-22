// VISTA: encargada de mostrar datos en pantalla

//Componemos la funcion que vamos a exportar en el controlador de mostrarUsuarios, obteniendo el div de listado descrito en el index y creando una fila para mostrar los resultados
export function mostrarUsuarios(usuarios) {
    const contenedor = document.getElementById("listado");
    contenedor.innerHTML = "";

    usuarios.forEach((usuario, index) => {
        const fila = document.createElement("div");
        //añadimos estilos y ponemso los parametros de si es par o impar para colorearlo
        fila.classList.add("usuario");
        fila.classList.add(index % 2 === 0 ? "par" : "impar");
        //Insertamos contenido HTML para esa fila
        fila.innerHTML = `
            <img src="${usuario.foto}">
            <p><strong>ID:</strong> ${usuario.id}</p>
            <p><strong>Nombre:</strong> ${usuario.nombre}</p>
            <p><strong>Apellido:</strong> ${usuario.apellido}</p>
            <p><strong>Email:</strong> ${usuario.email}</p>
        `;
        //Añadimos la fila al contenedor
        contenedor.appendChild(fila);
    });
}
//seleccionamos el contenedor donde se va a mostrar el usuario vaciando el contenido anterior del contenedor 
export function mostrarUsuarioFiltrado(usuario) {
    const contenedor = document.getElementById("listado");
    contenedor.innerHTML = "";

    //mostramos el mensaje de error o el filtro del ususario
    if (!usuario) {
        contenedor.innerHTML = "<p>No existe un usuario con ese ID.</p>";
        return;
    }

    contenedor.innerHTML = `
        <div class="usuario par">
            <img src="${usuario.foto}">
            <p><strong>ID:</strong> ${usuario.id}</p>
            <p><strong>Nombre:</strong> ${usuario.nombre}</p>
            <p><strong>Apellido:</strong> ${usuario.apellido}</p>
            <p><strong>Email:</strong> ${usuario.email}</p>
        </div>
    `;
}
