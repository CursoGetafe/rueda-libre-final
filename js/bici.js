class Bici {
  constructor(tipo, precio, nombre) {
    this.precio = precio;
    this.tipo = tipo;
    this.nombre = nombre;
    this.precioFormato = this.formatoEuro(this.precio);
  }

  formatoEuro(precio) {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
      useGrouping: "always",
    }).format(precio);
  }
}
