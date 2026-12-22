const respuesta = await fetch(new URL("../../data/precios.json", import.meta.url));

if (!respuesta.ok) {
    throw new Error(`No se pudo cargar precios.json: ${respuesta.status}`);
}

const configuracionPrecios = await respuesta.json();

function extraerBicis(tipoBici) {
    const bicis = configuracionPrecios.preciosBase.tipoBici[tipoBici];
    if (!bicis) return [];
    return Array.isArray(bicis) ? bicis : [bicis];
}

function extraerDatos(tipoBici, indice = 0) {
    return extraerBicis(tipoBici)[indice];
}

function extraerTodasBicis() {
    return Object.keys(configuracionPrecios.preciosBase.tipoBici);
}


export { configuracionPrecios, extraerBicis, extraerDatos, extraerTodasBicis }
