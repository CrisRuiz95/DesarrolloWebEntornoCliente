//EL controlador se encarga de coordinar las acciones entre el modelo y la vista ,por tanto: recibe eventos los valida y los muestra por pantalla (actualizandola)

const Controlador = {
    //Inicio
    init() {
        // LLama a la vista para que esta capture todos los elemeentos del HTML 
        Vista.init();

        //Creamos una funcion aleatoria para establecer los colores
        function aleatorio() {
            return Math.floor(Math.random() * 256);
        }
        //Para cambiar el fondo del input
        function cambiarFondoInput(e) {
            const color = `rgb(${aleatorio()}, ${aleatorio()}, ${aleatorio()})`;
             //usamos una función de evento donde seleccionamos su evento (input en este caso) y relacionamos con el color random que hemos hecho anteriormente.
            e.target.style.backgroundColor = color;
        }
        //Esta funcion sirve para quitar el color que se ha añadido anteriomente
        function resetFondo(e) {
            e.target.style.backgroundColor = "";
        }

       //Relacionamos por ID y llamamos a la función (cambiar el color del inpput/resetear ese color), cuando el mouse se ponga encima/se aleje.
            Vista.inputCodigo.addEventListener("mouseover", cambiarFondoInput);
            Vista.inputCodigo.addEventListener("mouseout", resetFondo);

            Vista.inputNombre.addEventListener("mouseover", cambiarFondoInput);
            Vista.inputNombre.addEventListener("mouseout", resetFondo);
        

//Para avisar al usuario sobre las condiciones de ingreso, he decidido mostrar la información o ayuda haciendo click, enseñando en un mensaje de un parrafo las instrucciones
                
                //Para la sección del código:
            Vista.inputCodigo.addEventListener("click", function() {
            Vista.ayudaCodigo.style.display = "block";
            });

            Vista.inputCodigo.addEventListener("blur", function() {
            Vista.ayudaCodigo.style.display = "none";
            });
        
              //Para la sección del nombre:
            Vista.inputNombre.addEventListener("click", function() {
            Vista.ayudaNombre.style.display = "block";
            });

            Vista.inputNombre.addEventListener("blur", function() {
            Vista.ayudaNombre.style.display = "none";
            });
                /*  SE SUSTITUYE document.getElementbyId por vista.input en este MVC ya que si no romperia con esta técnica*/

        // Sirve para registrar los datos que se ingresan al "añadir curso (codigo+nombre)"
         const form = document.getElementById("formCurso");
            form.addEventListener("submit", function(e) {
                Controlador.onSubmit(e);  
            });
        

        // Botones principales (mostrar/ocultar) establecemos las constantes/variables
        const MostrarTodos = document.getElementById("btnMostrarTodos");
        const OcultarTodos = document.getElementById("btnOcultarTodos");
        const MostrarOculto = document.getElementById("btnMostrarOculto");

        //Al hacer click en el boton (asociado arriba) el evento es escuchado y realizará la funcion de mostrar todos, ocultar o mostrar ocultos (depende del boton seleccionado)
        MostrarTodos.addEventListener("click", function() {
        Controlador.mostrarTodos();
        });
        
        OcultarTodos.addEventListener("click", function() {
        Controlador.ocultarTodos();
        });
        
        MostrarOculto.addEventListener("click", function() {
        Controlador.mostrarOcultos();
        });
        
        
        //AÑADIMOS EL BOTON CREADO EN EL HTML PARA AÑADIR EL CURSO OCULTO AL FINAL (EL CUAL AÑADIMOS POR UN PROMPT) se pone en dentro del init para que lo escuche al principio
        Vista.btnAñadirOcultoFinal.addEventListener("click", () => {
        // Ejecutar el prompt después del formulario (evita interferencias de foco)
        setTimeout(() => this.promptAñadirOcultoFinal(), 0);
        });

        // TEMRINA EL METODO INIT QUE HEMOS ABIERTO AL PRINCIPIO, actualizando con los datos escritos en lso metodos anteriores. (los muestra)
        this.actualizarVista();


        },


        //Aquí empezaría la parte donde empezamos a enviar los datos del formulario con los metodos anteriroes (los envía)
        onSubmit(e) {
            //Evita que el formulario recargue la página para no perder datos
        e.preventDefault();

        // Recogemos del formulario la información que introducimos en los inputs
        const codigo = Vista.inputCodigo.value.trim();
        let nombre = Vista.inputNombre.value.trim();

        // Validación código
         if (!Modelo.validarCodigo(codigo)) {
        alert("Código inválido. Ejemplo: DAW001/25");
        return;
    }

        // Validación nombre
         if (!Modelo.validarNombre(nombre)) {
        alert("Nombre inválido. Solo letras y entre 5 y 100 caracteres.");
        return;
    }

        // Ponemos la primera letra del nombre en mayuscula y actualizamos su nombre en el input
        nombre = nombre.charAt(0).toUpperCase() + nombre.slice(1);
        Vista.inputNombre.value = nombre;

        // Si el código está duplicado este no se podrá añadir en los cursos (con uno vale)
        if (Modelo.existeCodigo(codigo)) {
            alert("Este código ya existe. No puedes añadirlo dos veces.");
            return;
        }

        // Para hacer el resumen de lo que se ha añadido como curso.
        alert("Código y nombre válidos:\n" + codigo + "\n" + nombre);

        // Añadir el curso con su respectivo codigo y nombre junto con una alerta de que se ha realizado correctamente
        Modelo.agregarCurso(codigo, nombre);
        alert("Curso añadido correctamente");
        this.actualizarVista();
    },
    //********* Aqui acabamos de enviar los datos **********************//
    
    
//CONFIGURACIONES  DE LOS BOTONES --> LOS ASOCIAMOS CON EL MODELO y vamos actualizando la vista según vamos interactuando con ellos
    onEliminar(index) {
        Modelo.eliminarCurso(index); //Aqui no ponemos true o false porque eliminará el curso independientemente de que sea oculto o visible
        this.actualizarVista();
    },

    onOcultar(index) {
        Modelo.setVisibilidad(index, false); //Estos son los botones que aparecen en rosa/morado que nos permite ocultar un curso visible
        this.actualizarVista();
    },

    onMostrar(index) {
        Modelo.setVisibilidad(index, true); //LO mismo pero al revés.
        this.actualizarVista();
    },

    
    //Añadimos al final el curso oculto que deseemos a partir del boton de la vista y la función del modelo
    onAñadirFinal(index) {
        //devolvemos los cursos que tenemos y los buscamos según su código
    const codigo = Modelo.getCursos()[index].codigo;
    const ok = Modelo.moverOcultoAlFinal(codigo);
        if (!ok) {
            alert("Este curso no está oculto.");
            return;
        }

        alert("Curso movido al final.");
        this.actualizarVista();
    },


    mostrarOcultos() {
        Modelo.setTodosVisible(true); //No es necesario poner el index porque no selecciona uno en concreto (funcion del index) sino que todos los cursos se vuelven visibles
        this.actualizarVista();
    },
    
    ocultarTodos() {
        Modelo.setTodosVisible(false); // lo mismo que el anterior, pero en ocultos
        this.actualizarVista();
    },

    mostrarTodos() {
        Modelo.setTodosVisible(true); //Muestra todos los visibles 
        this.actualizarVista();
    },



    /************* CON EL BOTON EN EL HTML (PROMPT) *******************************/
    promptAñadirOcultoFinal() {
    const codigo = prompt("Introduce el código del curso oculto:");

    if (!codigo) {
        alert("Debes introducir un código.");
        return;
    }

    const correcto = Modelo.moverOcultoAlFinal(codigo);

    if (!correcto) {
        alert("Ese curso no existe o no está oculto.");
        return;
    }

    alert("Curso oculto movido al final del listado.");
    this.actualizarVista();
},

 //Actualizamos la vista: añadimos esta función actualizar la vista en todas las funciones que hagamos con los cursos y que se muestren por pantalla y no tenerlo  que repetir el metodo constantemente con varios métodos
    //ya que antes teniamos actualizarContador(), mostrarCursos(), 
    actualizarVista() {
        //Aquí seria para obtener los cursos que hemos añadido y visualizarlos en forma de lista (también actualiza la pantalla con el renderCursos *ver en vista.js*)
        Vista.redenCursos(Modelo.getCursos());
        //Llama al modelo de lo que sería la función de actualizarContador con los cursos visibles y total de cursos
        const total = Modelo.getContadores().total;
        const visibles = Modelo.getContadores().visibles;
        Vista.actualizarContadores(total, visibles);
    },

}; //Fin del controlador

// Inicializamos el controlador al cargar el archivo
Controlador.init();


