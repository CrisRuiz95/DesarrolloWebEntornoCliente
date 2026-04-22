//Esto es lo que el ususario ve en pantalla
const Vista = {
   
    init() {
        // Iniciamos con una asociación de la variable con el elemento ID del html
        this.inputCodigo = document.getElementById("codigoCurso");
        this.inputNombre = document.getElementById("nombreCurso");
        this.ayudaCodigo = document.getElementById("ayudaCodigo");
        this.ayudaNombre = document.getElementById("ayudaNombre");
        this.listado = document.getElementById("listadoCursos");
        this.contTotales = document.getElementById("contTotales");
        this.contVisibles = document.getElementById("contVisibles");
        this.btnAñadirOcultoFinal = document.getElementById("btnAñadirOcultoFinal");

    },

    //Redenderizamos el código donde se mostrará la información de los cursos creados (nombre+codigo) y sus botones
    redenCursos(cursos) {
        // limpiamos contenido porque los cursos ocultos aparecerían y los eliminados no desaparecerían y repitiría todo el listado anterior.
        this.listado.innerHTML = "";

        //Recorremos el index (toda la lista de los cursos) con el bucle for (también se puede hacer con un forEach)
        for (let index = 0; index < cursos.length; index++) {
        const curso = cursos[index];

        //añadimos/creamos un bloque div para posteriormente introducir código a partir de JS
        const div = document.createElement("div");
        //le damos la clase al div
        div.classList.add("cursoItem");

        //creamos una variable de texto donde irá el curso que se ha creado según su código en negrita y el nombre del curso
        let texto = `<strong>${curso.codigo}</strong> - ${curso.nombre}`;
        //Si el curso es invisible(oculto) llevará una etiqueta de oculto en la misma  fila
        if (!curso.visible) {
            texto += `<span class="etiquetaOculto"> (OCULTO)</span>`;
        }
        //En el html del div se mostrará el texto del curso, si este es visible aparecerá un botón de ocultar, en el caso contrario, se mostrará un boton de "mostrar". Además hemos añadido un botón que nos permite añadir el curso oculto al final
        div.innerHTML = `
            <p>${texto}</p>
            ${curso.visible ? `<button class="btnOcultar">Ocultar</button>` : `<button class="btnMostrar">Mostrar</button>`}
            <button class="btnEliminar">Eliminar</button>
            ${!curso.visible ? `<button class="btnAñadirFinal">Añadir al final</button>` : ""}
        `;

        //Esto hace funcionar los botones que hemos añadido con la renderización lo asociamos al controlador que contiene las funciones del modelo para ponerlas en marcha. Además cuando hacemos click al boton de añadir al final este se coloca así
        const btnEliminar = div.querySelector(".btnEliminar");
        if (btnEliminar) btnEliminar.addEventListener("click", () => Controlador.onEliminar(index));

        if (curso.visible) {
            const btnOcultar = div.querySelector(".btnOcultar");
            if (btnOcultar) btnOcultar.addEventListener("click", () => Controlador.onOcultar(index));
        } else {
            const btnMostrar = div.querySelector(".btnMostrar");
            if (btnMostrar) btnMostrar.addEventListener("click", () => Controlador.onMostrar(index));
        }
        const btnAñadirFinal = div.querySelector(".btnAñadirFinal");
        if (btnAñadirFinal) {
            btnAñadirFinal.addEventListener("click", () => Controlador.onAñadirFinal(index));
        }


        //Para poder hacer aparecer en el contenedor de nuestro div (listadoCursos) la información que hemos ido programando (ya que sino tendriamos los cursos en la memoria pero no visuales)
        this.listado.appendChild(div);
    }

    }, //Fin de la renderización

    //actualizamos los valores numéricos que muestra el html, mostrando los que estan visibles y los cursos totales
    actualizarContadores(total, visibles) {
        //obtenemos la variable asociada al ID de contador que establecimos anteriormente
         if (this.contTotales) {
             //se va sustituyendo el numero del span por el valor actualizado del contador de cursos totales
             this.contTotales.textContent = total;
    }
        //Lo mismo que antes
        if (this.contVisibles) {
        //Solo que ahora muestra los cursos visibles en el otro contador
        this.contVisibles.textContent = visibles;
    }
    }
};
