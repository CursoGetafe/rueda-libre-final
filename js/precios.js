import { calcularDescuentoTotal } from "./descuentos.js";
import { configuracionPrecios } from "./config.js";

export const TARIFA_BASE = configuracionPrecios.TARIFA_BASE;
export const IVA = configuracionPrecios.IVA;
export const SUPLEMENTO_FINDE = configuracionPrecios.SUPLEMENTO_FINDE;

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
    return redondear(descuentoSobreFinal);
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
        const precioExtra = configuracionPrecios.precios.extras[elementoExtra];
        if (typeof precioExtra === "number") total += precioExtra;
    });
    return total;
}

function obtenerPrecioTipo(tipo) {
    const precioTipo = configuracionPrecios.precios.tipoBici[tipo];
    return typeof precioTipo === "number" ? precioTipo : 0;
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

const elementoPrecio = typeof document !== "undefined"
    ? document.getElementById("precio-muestra")
    : null;

if (elementoPrecio) {
    elementoPrecio.textContent = formatoEuro(calcularPresupuesto({
        dias: 3,
        tipo: "montaña",
        extras: ["casco", "agua"]
    }));
}



