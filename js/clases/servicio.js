export default class Servicio {
  #servicios;
  constructor(nombre, precio, servicios) {
    this.nombre = nombre;
    this.precio = precio;
    this.#servicios = servicios;
  }

  calcularPrecio(modeloBici) {
    console.log("#servicios", this.#servicios);
  }
}
