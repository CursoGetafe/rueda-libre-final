export function calcularDescuentoTotal(precio, dias, esSocio, temporada) {
    return precio * (descontarDuracion(dias) * descontarSocio(esSocio) * descontarTemporada(temporada));
}


function descontarDuracion (dias) {
    let descuentoPorDuracion = 1;
    if (dias == 10) descuentoPorDuracion = 0.1
    else if (dias == 20) descuentoPorDuracion = 0.2
    else if (dias > 20) descuentoPorDuracion = 0.3
    return descuentoPorDuracion;
}

function descontarSocio (esSocio) {
    let descuentoSocio = 1;
    if (esSocio) descuentoSocio = 0.1;
    return descuentoSocio;
}

function descontarTemporada (temporada) {
    let descuentoPorTemporada = 1;
    switch (temporada) {
        case "media":
            descuentoPorTemporada = 0.1;
            break;
        case "baja":
            descuentoPorTemporada = 0.3
            break;
    }
    return descuentoPorTemporada;
}