import { calcularDescuentoTotal } from "./descuentos.js";

export const TARIFA_BASE = 15;
export const IVA = 21;
export const SUPLEMENTO_FINDE = 10;

export function redondear(numero, decimales = 2) {
    // numero = 1.005
    // decimales = 2
    // (1.005 * 10^2) -> (Math.round(total))*10^-2
    // (100.5) -> (101)*10^-2 = 1.01
    return Number(Math.round(numero + 'e' + decimales) + 'e-' + decimales);
}

export function formatoEuro(precio) {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(precio);
}


export function calcularPresupuesto({dias, tipo, extras = [], esSocio = false, temporada = "alta"}) {
    let precioFinal = calcularPrecioFinal(dias, tipo, extras);
    let descuentoSobreFinal = calcularDescuentoTotal(precioFinal, dias, esSocio, temporada);
    return descuentoSobreFinal;
}


// FUNCIONES PROPIAS
function calcularPrecioFinal(dias, tipo, extras = []) {
    const fecha = new Date();
    let diaSemanaActual = fecha.getUTCDay()
    let totalDias = diaSemanaActual + dias;
    let precioTotal = 0;
    while (diaSemanaActual < totalDias) {
        let diaActualBucle = diaSemanaActual % 7;
        if (diaActualBucle == 0 || diaActualBucle == 6) {
            precioTotal += calcularSuplemento(obtenerPrecioTipo(tipo), SUPLEMENTO_FINDE);
        } else {
            precioTotal += obtenerPrecioTipo(tipo);
        }
        ++diaSemanaActual;
    }
    return precioTotal + calcularExtras(extras);
}

function calcularExtras(extras) {
    let total = 0;
    extras.forEach(elementoExtra => {
        if (elementoExtra == "casco") total += 5;
        if (elementoExtra == "agua") total += 3;
    });
    return total;
}

function obtenerPrecioTipo(tipo) {
    switch (tipo) {
        case "montaña":
            return 15;
        case "electrica":
            return 10;
        case "urbana":
            return 5;
        case "plegable":
            return 20;
        default:
            return 0;
    }
}

function calcularSuplemento(precioBici, suplemento) {
    let precioConIva = null;
    if (!isNaN(precioBici)) {
        precioConIva = (precioBici * (100 + suplemento)) / 100;
        //let precioConBici = precioBici + (precioBici * (IVA / 100));
    }
    return precioConIva;
}

function calcularIva(precioBici) {
    return calcularSuplemento(precioBici, IVA);
}

let precioBici = 10;
//let precioConIva = calcularIva(precioBici)
let alquiler = {
    dias: 3,
    tipo: "montaña",
    extras: ["casco", "agua"]
}
let precioAbsoluto = calcularPresupuesto(alquiler);
console.log(precioAbsoluto);
document.getElementById("precio-muestra").textContent = precioAbsoluto;



