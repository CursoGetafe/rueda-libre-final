import { configuracionPrecios } from "./config.js";

export function calcularDescuentoTotal(precio, dias, esSocio, temporada) {
    return precio *
        (1 - descontarDuracion(dias)) *
        (1 - descontarSocio(esSocio)) *
        (1 - descontarTemporada(temporada));
}


function descontarDuracion (dias) {
    const descuentos = configuracionPrecios.descuentos.duracion;
    if (dias < 5) return 0;
    if (dias >= 5 && dias <= 10) return descuentos.cincoDiezDias;
    if (dias <= 20) return descuentos.menosVeinteDias;
    return descuentos.masVeinteDias;
}

function descontarSocio (esSocio) {
    return esSocio ? configuracionPrecios.descuentos.socio : 0;
}

function descontarTemporada (temporada) {
    return configuracionPrecios.descuentos.temporada[temporada] ?? 0;
}