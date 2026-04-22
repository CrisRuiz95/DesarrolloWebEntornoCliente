//Aquí hacemos el array para guardar todos los cursos:
let cursos = [];

// **************************** PUNTO 1.2 ************************************** //

//Creamos una funcion aleatoria para establecer los colores
function aleatorio (){
    return Math.floor(Math.random()*256);
}
//Para cambiar el fondo del input
function cambiarFondoInput(e){
    var color = `rgb(${aleatorio()}, ${aleatorio()}, ${aleatorio()})`;

    //usamos una función de evento donde seleccionamos su evento (input en este caso) y relacionamos con el color random que hemos hecho anteriormente.
    e.target.style.backgroundColor = color ;
}
//Esta funcion sirve para quitar el color que se ha añadido anteriomente
function reset (e){
    e.target.style.backgroundColor = "";
}
//Relacionamos por ID y llamamos a la función (cambiar el color del inpput/resetear ese color), cuando el mouse se ponga encima/se aleje.
document.getElementById("codigoCurso").addEventListener("mouseover", cambiarFondoInput);
document.getElementById("codigoCurso").addEventListener("mouseout", reset);

document.getElementById("nombreCurso").addEventListener("mouseover", cambiarFondoInput);
document.getElementById("nombreCurso").addEventListener("mouseout", reset);

// **************************** PUNTO 1.3 y 1.4 ************************************** //


    //DEfinimos la constante form porque es donde va a operar nuestro evento
    const form = document.getElementById("formCurso");

    //Asociamos el evento con el submit por medio de una función de evento
        form.addEventListener("submit", function(e) {
            //Para que la página no se recargue ya que el formulario no se envia al servidor
        e.preventDefault();

        // Obtienemos el valor directamente del input asociado a "codigo"
        const codigo = document.getElementById("codigoCurso").value;

        //DEFINIMOS nuestra expresión irregular de manera que utilice 3 letras, 3 numeros una barra separando el codigo del año en dos dígitos.
        const expReg = /^[a-z]{3}[0-9]{3}\/[0-9]{2}$/i;
        //Aqui no vamos a usar /i porque al tener acentos y caracteres de la lengua española no funcionaría correctamente, así que añadimos lo que puede incorporarse siempre y cuando tenga un minimo de 5 carácteres y un maximo de 100
        const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{5,100}$/; 

        //Si la expresión irregular del código que hemos introducido no es igual a lo que hemos definido anteriormente, saltará una alerta de invalidez.
        if (!expReg.test(codigo)) {
            alert("Código inválido. Ejemplo: DAW001/25");
            return; 
        } else {
            alert("Código válido");
            //Se podrá guardar posteriormente para los siguientes pasos
        }

        let nombre = document.getElementById("nombreCurso").value; 

        if (!regexNombre.test(nombre)) {
        alert("Nombre inválido. Solo letras y entre 5 y 100 caracteres.");
        return;
    } else {
        alert("Nombre Válido")
    }
    
    // Convertir primera letra a mayúscula de la frase (es el 0 porque cuenta la primera letra como la posición 0)
    nombre = nombre.charAt(0).toUpperCase() + nombre.slice(1);

     // ACTUALIZAMOS el input con el nombre corregido
    document.getElementById("nombreCurso").value = nombre;

    //Nos hace un resumen de lo que hemos añadido
    alert("Código y nombre válidos:\n" + codigo + "\n" + nombre);

    
    // COMPROBAMOS SI EL CURSO QUE VAMOS A INTRODUCIR YA ESTA AÑADIDO EN EL ARRAY
    let existe = false;

    //buscamos por todo el array si hay codigos de ls cursos iguales
    for (let i = 0; i < cursos.length; i++) {
        if (cursos[i].codigo === codigo) {
            existe = true;
            break; 
        }
    }

    //Si existe nos sale el mensaje de alerta
    if (existe) {
        alert("Este código ya existe. No puedes añadirlo dos veces.");
        return; // detenemos la función
    }

    // Crear objeto del curso (todos los cursos que añadamos por default serán visibles)
    const curso = {
        codigo: codigo,
        nombre: nombre,
        visible: true
    };

    // Añadir al array
    cursos.push(curso);
    actualizarContador()

    alert("Curso añadido correctamente");
    
 });

    // **************************** PUNTO 1.5 ************************************** //

    //Para avisar al usuario sobre las condiciones de ingreso, he decidido mostrar la información o ayuda haciendo click, enseñando en un mensaje de un parrafo las instrucciones
                //Para la sección del código:
    document.getElementById("codigoCurso").addEventListener("click", function() {
    document.getElementById("ayudaCodigo").style.display = "block";
});

    document.getElementById("codigoCurso").addEventListener("blur", function() {
    document.getElementById("ayudaCodigo").style.display = "none";
});


                   //Para la sección del nombre:
    document.getElementById("nombreCurso").addEventListener("click", function() {
    document.getElementById("ayudaNombre").style.display = "block";
});

    document.getElementById("nombreCurso").addEventListener("blur", function() {
    document.getElementById("ayudaNombre").style.display = "none";
});
 

 // **************************** PUNTO 2.1 ************************************** //

 //Tenemos que actualizar el contador de los cursos cada vez que se añade uno al array siendo c cada curso del array registrado (!!!!!!el contador se elimina también cuando se reinicia la pagina o se sale!!!! hacer un localStorage cuando se tenga todo el código)
function actualizarContador() {
    document.getElementById("contTotales").textContent = cursos.length;
    document.getElementById("contVisibles").textContent = cursos.filter(c => c.visible).length;
}

// **************************** PUNTO 2.2 ************************************** //
/*VAMOS A DEFINIR LA FUNCION DE MOSTRARCURSOS QUE POSTERIORMENTE CONFIGURAREMOS EN EL BOTON */
function mostrarCursos() {
    //creamos una variable contenedor donde iran todas las clausulas que nos pide el ejercicio para este apartado en el ID establecido anteriormente en el HTML de listadoCursos.
    const contenedor = document.getElementById("listadoCursos");
    // Limpiamos contenido porque los cursos ocultos aparecerían y los eliminados no desaparecerían y repitiría todo el listado anterior.
    contenedor.innerHTML = ""; 

//Este método recorre todos los elementos del array y ejecuta una función para cada uno, (se puede usar un for) por lo que el index nos "marca" el curso en el que estamos para posteriormente poder manipular con él.
    cursos.forEach((curso, index) => {

    // Contenedor de cada curso añadiendo a modo de lista
    const div = document.createElement("div");
    div.classList.add("cursoItem");

    // Mostramos el texto del curso con su código y nombre
    let texto = `<strong>${curso.codigo}</strong> - ${curso.nombre}`;

    // Si el curso está oculto, se añade la etiqueta (OCULTO)
    if (!curso.visible) {
        texto += `<span class="etiquetaOculto"> (OCULTO)</span>`;
    }

    // En el caso en el que el curso esté visible tendremos el boton de ocultar, (sino) en el caso en el que este oculto el curso tendremos el boton de mostrar
    //También tenemos el botón de eliminar
    div.innerHTML = ` <p>${texto}</p>
        ${curso.visible 
            ? `<button class="btnOcultar">Ocultar</button>`
            : `<button class="btnMostrar">Mostrar</button>`}
        <button class="btnEliminar">Eliminar</button> `;

    //Aquí lo que hace es que al hacer click al boton de ocultar el curso se vuelve oculto (false)
    if (curso.visible) {
        div.querySelector(".btnOcultar").addEventListener("click", () => {
            curso.visible = false;
            mostrarCursos();
            actualizarContador();
        });

    // En este caso, si por el contrario, el boton está en "mostrar" significa que el curso está oculto por lo que al hacer click el curso se vuelve visible (true)
    } else {
        div.querySelector(".btnMostrar").addEventListener("click", () => {
            curso.visible = true;
            //Actualizamos el contador del inicio (cursos visibles,total cursos)
            mostrarCursos();
            actualizarContador();
        });
    }

    // El boton de eliminar se programa en esta parte para poder eliminar el curso
    div.querySelector(".btnEliminar").addEventListener("click", () => {
       //Busca el curso y lo modifica, (en este caso lo elimina una vez)
        cursos.splice(index, 1);
        mostrarCursos();
        actualizarContador();
    });

    //Para poder hacer aparecer en el contenedor de nuestro div (listadoCursos) la información que hemos ido programando
    contenedor.appendChild(div);
});
}
//Programamos el botón de mostrar todos:
document.getElementById("btnMostrarTodos").addEventListener("click", () => {
    //Se recorre el index en busca de los cursos visibles y los muestra en el contador (También se podria hacer con el forEach)
    for (let index = 0; index < cursos.length; index++){
        cursos[index].visible = true;
    }
    mostrarCursos();                               
    actualizarContador();                          
});


//Programamos el botón de Ocultar Todos:
document.getElementById("btnOcultarTodos").addEventListener("click", () => {

    // Recorremos el array y ponemos todos los cursos como NO visibles (es decir, ocultos)
    for (let index = 0; index < cursos.length; index++) {
        cursos[index].visible = false;
    }

    mostrarCursos();       
    actualizarContador();  
});

//Programamos el boton "mostrar cursos ocultos" Es igual que el anterior pero en vez de visibilidad falsa es verdadera.

document.getElementById("btnMostrarOculto").addEventListener("click", () => {

    cursos.forEach(curso => {
    curso.visible = true; 
 });

    mostrarCursos();      
    actualizarContador(); 
     
});

