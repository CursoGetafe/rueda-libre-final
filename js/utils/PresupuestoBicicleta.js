import { configuracionPrecios } from "../config.js";

export class PresupuestoBicicleta {
    static TARIFA_BASE = configuracionPrecios.TARIFA_BASE;
    static IVA = configuracionPrecios.IVA;
    static SUPLEMENTO_FINDE = configuracionPrecios.SUPLEMENTO_FINDE;
    static ALQUILER = configuracionPrecios.alquiler;
    static SERVICIOS = configuracionPrecios.servicios;

    static redondear(numero, decimales = 2) {
        return Number(Math.round(numero + "e" + decimales) + "e-" + decimales);
    }

    static formatoEuro(precio) {
        return new Intl.NumberFormat("es-ES", {
            style: "currency",
            currency: "EUR",
            useGrouping: "always",
        }).format(precio);
    }

    static calcularPresupuesto({dias, tipo, extras = [], esSocio = false, temporada = "alta"}) {
        
        const subtotalConSuplementos = this.#calcularPrecioFinal(dias, tipo, extras);
        const conDescuentos = this.calcularDescuentoTotal(subtotalConSuplementos, dias, esSocio, temporada);
        //const totalConIva = this.#calcularIva(conDescuentos);

        const objeto = {
            "entrada": {
                "dias": dias,
                "tipo": tipo,
                "extras": extras,
                "socio": esSocio,
                "temporada": temporada
            },
            "precioFinal": subtotalConSuplementos,
            "precioDescuento": conDescuentos,
            "totalConIva": conDescuentos
        }
        //console.log(objeto);

        return this.redondear(conDescuentos);
    }

    static calcularDescuentoTotal(precio, dias, esSocio, temporada) {
        return (
            precio *
            (1 - this.#descontarDuracion(dias)) *
            (1 - this.#descontarSocio(esSocio)) *
            (1 - this.#descontarTemporada(temporada))
        );
    }


    // FUNCIONES PRIVADAS PARA DESCUENTOS
    static #descontarDuracion(dias) {
        const descuentos = configuracionPrecios.descuentos.duracion;
        if (dias < 5) return 0;
        if (dias <= 10) return descuentos.cincoDiezDias;
        if (dias <= 20) return descuentos.menosVeinteDias;
        return descuentos.masVeinteDias;
    }

    static #descontarSocio(esSocio) {
        return esSocio ? configuracionPrecios.descuentos.socio : 0;
    }

    static #descontarTemporada(temporada) {
        return configuracionPrecios.descuentos.temporada[temporada] ?? 0;
    }

    // FUNCIONES PRIVADAS DE SUPLEMENTOS E IVA
    static #calcularPrecioFinal(dias, tipo, extras = []) {
        const fecha = new Date();
        let diaSemanaActual = fecha.getUTCDay();
        const totalDias = diaSemanaActual + dias;
        let precioTotal = 0;

        while (diaSemanaActual < totalDias) {
            const diaActualBucle = diaSemanaActual % 7;
            const precioBaseDia = this.#obtenerPrecioTipo(tipo);

            if (diaActualBucle === 0 || diaActualBucle === 6) {
                precioTotal += this.#calcularSuplemento(precioBaseDia, this.SUPLEMENTO_FINDE);
            } else {
                precioTotal += precioBaseDia;
            }
            ++diaSemanaActual;
        }
        return precioTotal + this.#calcularExtras(extras);
    }

    static #calcularExtras(extras) {
        let total = 0;
        for (const elementoExtra of extras) {
            const precioExtra = configuracionPrecios.preciosBase.extras[elementoExtra]?.precio;
            if (typeof precioExtra === "number") {
                total += precioExtra;
            }
        }
        return total;
    }

    static #obtenerPrecioTipo(tipo) {
        const precioTipo = configuracionPrecios.preciosBase.tipoBici[tipo]?.precio;
        return typeof precioTipo === "number" ? precioTipo : 0;
    }

    static #calcularSuplemento(precioBici, suplemento) {
        if (typeof precioBici !== "number" || Number.isNaN(precioBici)) {
            return 0;
        }
        return (precioBici * (100 + suplemento)) / 100;
    }

    static #calcularIva(importe) {
        return this.#calcularSuplemento(importe, this.IVA);
    }
}