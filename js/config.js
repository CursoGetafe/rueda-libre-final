const respuesta = await fetch(new URL("../data/precios.json", import.meta.url));

if (!respuesta.ok) {
    throw new Error(`No se pudo cargar precios.json: ${respuesta.status}`);
}

export const configuracionPrecios = await respuesta.json();
