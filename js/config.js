const respuesta = await fetch(new URL("../data/precios.json", import.meta.url));

if (!respuesta.ok) {
    throw new Error(`No se pudo cargar precios.json: ${respuesta.status}`);
}

const configuracionPrecios = await respuesta.json();

function extraerDatos(tipoBici) {
    return configuracionPrecios.preciosBase.tipoBici[tipoBici];
}

function extraerTodasBicis() {
    return Object.keys(configuracionPrecios.preciosBase.tipoBici);
}


export { configuracionPrecios, extraerDatos, extraerTodasBicis }
