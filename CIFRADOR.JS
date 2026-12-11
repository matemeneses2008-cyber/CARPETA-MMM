const MAYUS = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚÜ";
const MINUS = "abcdefghijklmnñopqrstuvwxyzáéíóúü";

const CLAVE = 3;


// FUNCIÓN PARA CIFRAR

function cifrar(texto) {
    let resultado = "";

    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];
        let posicion = MAYUS.indexOf(caracter);

        if (posicion !== -1) {
            let nuevaPosicion = (posicion + CLAVE) % MAYUS.length;
            resultado += MAYUS[nuevaPosicion];
        } else {
            posicion = MINUS.indexOf(caracter);

            if (posicion !== -1) {
                let nuevaPosicion = (posicion + CLAVE) % MINUS.length;
                resultado += MINUS[nuevaPosicion];
            } else {
                resultado += caracter;
            }
        }
    }

    return resultado;
}


// FUNCIÓN PARA DESCIFRAR

function descifrar(texto) {
    let resultado = "";

    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];
        let posicion = MAYUS.indexOf(caracter);

        if (posicion !== -1) {
            let nuevaPosicion = (posicion - CLAVE + MAYUS.length) % MAYUS.length;
            resultado += MAYUS[nuevaPosicion];
        } else {
            posicion = MINUS.indexOf(caracter);

            if (posicion !== -1) {
                let nuevaPosicion = (posicion - CLAVE + MINUS.length) % MINUS.length;
                resultado += MINUS[nuevaPosicion];
            } else {
                resultado += caracter;
            }
        }
    }

    return resultado;
}


// ELEMENTOS HTML

const selector = document.getElementById("archivo");
const nombre = document.getElementById("nombreArchivo");
const contenido = document.getElementById("contenido");
const estado = document.getElementById("estado");

const btnCifrar = document.getElementById("btnCifrar");
const btnDescifrar = document.getElementById("btnDescifrar");
const btnLimpiar = document.getElementById("btnLimpiar");

let archivoActual = null;


// SELECCIONAR Y LEER ARCHIVO

selector.addEventListener("change", function () {
    const archivo = selector.files[0];

    if (!archivo) return;

    if (!archivo.name.toLowerCase().endsWith(".txt")) {
        alert("Selecciona un archivo .txt");
        limpiar();
        return;
    }

    archivoActual = archivo;

    const lector = new FileReader();

    lector.onload = function (evento) {
        contenido.value = evento.target.result;
        nombre.textContent = "Archivo seleccionado: " + archivo.name;
        estado.textContent = "Archivo cargado correctamente.";

        btnCifrar.disabled = false;
        btnDescifrar.disabled = false;
    };

    lector.onerror = function () {
        alert("No se pudo leer el archivo.");
        limpiar();
    };

    lector.readAsText(archivo, "UTF-8");
});


// DESCARGAR ARCHIVO


function descargarArchivo(texto, nombreArchivo) {
    const blob = new Blob([texto], {
        type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");

    enlace.href = url;
    enlace.download = nombreArchivo;

    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);

    setTimeout(function () {
        URL.revokeObjectURL(url);
    }, 1000);
}


// CIFRAR Y DESCARGAR

btnCifrar.addEventListener("click", function () {
    if (!archivoActual) {
        alert("Primero selecciona un archivo.");
        return;
    }

    const textoOriginal = contenido.value;
    const textoCifrado = cifrar(textoOriginal);

    const nombreNuevo =
        archivoActual.name.replace(/\.txt$/i, "") + "_cifrado.txt";

    descargarArchivo(textoCifrado, nombreNuevo);

    estado.textContent = "Archivo cifrado: " + nombreNuevo;
});


// DESCIFRAR Y DESCARGAR

btnDescifrar.addEventListener("click", function () {
    if (!archivoActual) {
        alert("Primero selecciona un archivo cifrado.");
        return;
    }

    const textoCifrado = contenido.value;
    const textoDescifrado = descifrar(textoCifrado);

    const nombreNuevo =
        archivoActual.name.replace(/\.txt$/i, "") + "_descifrado.txt";

    descargarArchivo(textoDescifrado, nombreNuevo);

    estado.textContent = "Archivo descifrado: " + nombreNuevo;
});


// LIMPIAR

function limpiar() {
    archivoActual = null;

    selector.value = "";
    contenido.value = "";

    nombre.textContent = "Ningún archivo seleccionado";
    estado.textContent = "";

    btnCifrar.disabled = true;
    btnDescifrar.disabled = true;
}

btnLimpiar.addEventListener("click", limpiar);