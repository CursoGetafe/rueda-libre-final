import { configuracionPrecios, extraerDatos } from "./utils/config.js";
import { PresupuestoBicicleta } from "./utils/PresupuestoBicicleta.js";

function crearElementoExtras(idElemento, nombreElemento, precioElemento) {
    const elementoBase = document.createElement("li");
    elementoBase.classList += "formulario__opcion"

    const elementoInput = document.createElement("input");
    elementoInput.type = "checkbox";
    elementoInput.id = `extra-${idElemento}`;
    elementoInput.name = "extras";
    elementoInput.value = idElemento;
    elementoInput.classList += "formulario__checkbox";

    const elementoLabel = document.createElement("label");
    elementoLabel.htmlFor = `extra-${idElemento}`;
    elementoLabel.classList += `formulario__label formulario__label--opcion`;
    elementoLabel.innerText = `${nombreElemento} - ${PresupuestoBicicleta.formatoEuro(precioElemento)}`;

    elementoBase.appendChild(elementoInput);
    elementoBase.appendChild(elementoLabel);
    

    return elementoBase;
}

function sumarDias(fechaBase, dias) {
    const nuevaFecha = new Date(fechaBase);
    nuevaFecha.setDate(nuevaFecha.getDate() + dias);
    return nuevaFecha.toISOString().split('T')[0]; // Devuelve YYYY-MM-DD en hora local
}

function cargarExtras() {
    const ulExtras = document.getElementById("lista-extras");
    const extras = configuracionPrecios.preciosBase.extras;

    Object.keys(extras).forEach(extra => {
        let nombre = extras[extra].nombre;
        let precio = extras[extra].precio;
        console.log(extra, nombre, precio);
        const elemento = crearElementoExtras(extra, nombre, precio);
        ulExtras.appendChild(elemento);  
    });
}

function configurarFechaReservas() {
    const elementoFechaReserva = document.getElementById("fechaReserva");
    const elementoFechaEntrega = document.getElementById("fechaEntrega");

    const fechaActual = new Date();
    const hoyStr = sumarDias(fechaActual, 0);
    const maxReservaStr = sumarDias(fechaActual, 7);

    elementoFechaReserva.min = hoyStr;
    elementoFechaReserva.max = maxReservaStr;

    elementoFechaReserva.addEventListener("change", (e) => {
        if (!e.target.value) return;
        elementoFechaEntrega.value = null;
        elementoFechaEntrega.removeAttribute("disabled");

        const fechaElegida = new Date(e.target.value);
        elementoFechaEntrega.min = e.target.value;
        elementoFechaEntrega.max = sumarDias(fechaElegida, 40);

        if (elementoFechaEntrega.value && elementoFechaEntrega.value < elementoFechaEntrega.min) {
            elementoFechaEntrega.value = e.target.value;
        }
    });
}

function obtenerDatosBici(tipoBici, indiceBici) {
    const bici = extraerDatos(tipoBici, indiceBici);
    if (!bici) {
        throw new Error(`No se encontró la bicicleta ${tipoBici} con índice ${indiceBici}.`);
    }
    return bici.nombre;
}

function cargarTipoBici(tipoBici, indiceBici) {
    document.getElementById("tipo-bici").innerText = obtenerDatosBici(tipoBici, indiceBici);
    document.getElementById("img-descriptiva").setAttribute("src", `./assets/multimedia/bici-${tipoBici}-400.webp`);    
    cargarExtras();
    configurarFechaReservas();
}


try {
    const urlParams = new URLSearchParams(window.location.search);
    let tipoBici = urlParams.get("tipoBici");
    if (!tipoBici) {
        //throw new Error("Falta el parámetro 'tipoBici' en la URL.");
        //window.location.href = `galeria.html`;
        tipoBici = "urbana";
    }
    const indiceBici = Number(urlParams.get("indiceBici") ?? 0);
    if (!Number.isInteger(indiceBici) || indiceBici < 0) {
        throw new Error(`Índice de bicicleta no válido: ${indiceBici}`);
    }
    localStorage.setItem("tipoBici", tipoBici);
    cargarTipoBici(tipoBici, indiceBici);
} catch (error) {
    let errorMsg = `Error al cargar el tipo de bici:\n ${error}`;
    console.error(errorMsg);
    //window.location.href = `index.html`;
}
