import { extraerDatos, extraerTodasBicis } from "./config.js";
import { PresupuestoBicicleta } from "./utils/PresupuestoBicicleta.js"

const galeria_list = document.getElementById("galeria_list");

for (const tipoBici of extraerTodasBicis()) {
    galeria_list.appendChild(crearElementosGaleria(tipoBici));
}

function crearElementosGaleria(tipoBici) {
    const datos = extraerDatos(tipoBici);

    const precio = datos.precio;
    const nombre = datos.nombre;
    const descripcion = datos.descripcion;
    //const stock = datos.stock;
    const imgUrl = datos.imgUrl;

    let li = document.createElement("li");
    li.classList += "galeria__item";

    let article = document.createElement("article");
    article.classList += "producto";
    article.setAttribute("aria-labelledby", `producto-${tipoBici}`);

    let divContenedor = document.createElement("div");
    divContenedor.classList += "producto__link";

    let figure = document.createElement("figure");
    figure.classList += "producto__figura";

    let img = document.createElement("img");
    img.src = imgUrl;
    img.alt = descripcion;
    img.classList += "producto__imagen";
    img.width = "800";
    img.height = "500";
    img.decoding = "async";

    let title = document.createElement("h2");
    title.id = `producto-${tipoBici}`;
    title.classList += "producto__nombre";
    title.innerText = nombre;

    let elementoPrecio = document.createElement("p");
    elementoPrecio.classList += "producto__precio";
    elementoPrecio.innerText = `Desde ${PresupuestoBicicleta.formatoEuro(precio)} / día`;

    let link = document.createElement("a");
    link.classList += "button_link";
    //link.href = `reservas.html?tipoBici=${tipoBici}`;
    link.href = `reservas_js.html?tipoBici=${tipoBici}`;
    link.innerText = "Reservar";


    figure.appendChild(img);
    divContenedor.appendChild(figure);
    divContenedor.appendChild(title);
    divContenedor.appendChild(elementoPrecio);
    divContenedor.appendChild(link);

    article.appendChild(divContenedor);
    li.appendChild(article);

    return li;
}
