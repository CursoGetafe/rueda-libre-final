import { extraerBicis, extraerTodasBicis } from "./utils/config.js";
import { PresupuestoBicicleta } from "./utils/PresupuestoBicicleta.js";

const galeria_list = document.getElementById("galeria_list");
const selectPadre = document.getElementById("filtroBici");

const respuestaPlantilla = await fetch(
    new URL("../templates/galeria-item.html", import.meta.url),
);

if (!respuestaPlantilla.ok) {
    throw new Error(
        `No se pudo cargar la plantilla de galería: ${respuestaPlantilla.status}`,
    );
}

const documentoPlantilla = new DOMParser().parseFromString(
    await respuestaPlantilla.text(),
    "text/html",
);
const plantillaGaleria = documentoPlantilla.querySelector(
    "#plantilla-galeria-item",
);

if (
    !(plantillaGaleria instanceof HTMLTemplateElement) ||
    !plantillaGaleria.content.firstElementChild
) {
    throw new Error("No se encontró el contenido de la plantilla de galería.");
}

if (!galeria_list) {
    throw new Error("No se encontró la lista de elementos de la galería.");
}

for (const tipoBici of extraerTodasBicis()) {
    selectPadre.appendChild(crearFiltroTipo(tipoBici));
    extraerBicis(tipoBici).forEach((datos, indice) => {
        galeria_list.appendChild(crearElementosGaleria(tipoBici, datos, indice));
    });
}

selectPadre.addEventListener("change", () => {
    const eleccion = selectPadre.value;

    const elementosProducto = document.getElementsByClassName("producto");
    for (const elemento of elementosProducto) {
        const elementoPadre = elemento.parentElement;
        const labelledBy = elemento.getAttribute("aria-labelledby") || "";
        const categoria = labelledBy.split("-")[1];

        const debeMostrar = eleccion === "all" || categoria === eleccion;
        elementoPadre.style.display = debeMostrar ? "" : "none";
    }
});

function crearFiltroTipo(tipoBici) {
    const option = document.createElement("option");
    option.value = tipoBici;
    option.innerText = tipoBici.toUpperCase().charAt(0) + tipoBici.slice(1);
    return option;
}

function crearElementosGaleria(tipoBici, datos, indice) {
    const precio = datos.precio;
    const nombre = datos.nombre;
    const descripcion = datos.descripcion;
    //const stock = datos.stock;
    const imgUrl = datos.imgUrl;

    const li = plantillaGaleria.content.firstElementChild.cloneNode(true);
    const article = li.querySelector("[data-gallery-field='article']");
    article.setAttribute("aria-labelledby", `producto-${tipoBici}-${indice}`);
    const img = li.querySelector("[data-gallery-field='image']");
    img.src = imgUrl;
    img.alt = descripcion;
    const title = li.querySelector("[data-gallery-field='name']");
    title.id = `producto-${tipoBici}-${indice}`;
    title.textContent = nombre;
    const elementoPrecio = li.querySelector("[data-gallery-field='price']");
    elementoPrecio.textContent = `Desde ${PresupuestoBicicleta.formatoEuro(precio)} / día`;
    const link = li.querySelector("[data-gallery-field='booking-link']");
    const parametrosReserva = new URLSearchParams({
        tipoBici,
        indiceBici: String(indice),
    });
    link.href = `alquiler.html?${parametrosReserva}`;

    return li;
}
