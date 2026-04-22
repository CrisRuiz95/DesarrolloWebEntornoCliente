//Aqui se encuentran las funciones que se encargan de manejar la información referente a las normas y datos
const Modelo = {
    cursos: [],

    /*********** ESTAS DOS VALIDACIONES SON PARA EL CODIGO Y NOMBRE DEL CURSO ************/
    validarCodigo(codigo) {
        //DEFINIMOS nuestra expresión irregular de manera que utilice 3 letras, 3 numeros una barra separando el codigo del año en dos dígitos.
        const expReg = /^[a-z]{3}[0-9]{3}\/[0-9]{2}$/i;
        return expReg.test(codigo);
    },

    validarNombre(nombre) {
        //Aqui no vamos a usar /i porque al tener acentos y caracteres de la lengua española no funcionaría correctamente, así que añadimos lo que puede incorporarse siempre y cuando tenga un minimo de 5 carácteres y un maximo de 100
        const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{5,100}$/;
        return regexNombre.test(nombre);
    },

    /*********** ES PARA VER SI EXISTE EL NOMBRE DEL CODIGO IGUAL QUE OTRO ************/
    existeCodigo(codigo) {
    for (let i = 0; i < this.cursos.length; i++) {
        if (this.cursos[i].codigo === codigo) {
            return true;
        }
    }
    return false;
    },

    /*********** ES PARA AGREGAR CURSO CON CODIGO, NOMBRE Y VISIBLE POR DEFAULT ************/
    agregarCurso(codigo, nombre) {
        this.cursos.push({ codigo, nombre, visible: true });
    },

    /*********** ES PARA ELIMINAR EL CURSO ************/
    eliminarCurso(index) {
        //Busca el curso y lo modifica, (en este caso lo elimina una vez)
        this.cursos.splice(index, 1);
    },

    /*********** ES PARA EVALUAR LA VISIBILIDAD DEL CURSO ************/
    setVisibilidad(index, estado) {
        if (this.cursos[index]) {
            this.cursos[index].visible = estado; //estado es un boleano (true o false)
        }
    },

    /*********** PARA ESTABLECER EL ESTADO A VISIBLE(TRUE) ************/
    setTodosVisible(estado) {
    for (let i = 0; i < this.cursos.length; i++) {
        this.cursos[i].visible = estado;
    }
    },

    /*********** PARA DEVOLVER LOS CURSOS QUE SE HAN CREADO ************/
    getCursos() {
        return this.cursos;
    },

    /*********** PARA DEVOLVER TODOS LOS CURSOS REGISTRADOS QUE SEAN VISIBLES(TRUE) ************/
    getContadores() {
        return {
            total: this.cursos.length,
            //Devuelve solo los cursos cuyo atributo(estado) visible sea true
            visibles: this.cursos.filter(c => c.visible).length
        };
    },


   /****************** PARA EL CURSO AL FINAL DEL LISTADO DE LOS CURSOS Y PARA MOVER EL CURSO MEDIANTE PROMT AL FINAL DE LOS CURSOS************************/
   moverOcultoAlFinal(codigo) {
    const curso = this.cursos.find(c => c.codigo === codigo && !c.visible);
    if (!curso) return false;

    this.cursos = this.cursos.filter(c => c !== curso);
    this.cursos.push(curso);

    return true;
}



};
