<<<<<<< HEAD
export default class Bici {
=======
export class Bici {
>>>>>>> aaddd9cc1f416760fda567779f5fb005303ead4c
  constructor(
    tipo,
    { precio_hora = 0, precio_dia = 0, precio_semana = 0 },
    nombre = "",
<<<<<<< HEAD
    iva = 0,
  ) {
=======
    id = 0,
  ) {
    this.id = id;
>>>>>>> aaddd9cc1f416760fda567779f5fb005303ead4c
    this.precio_dia = precio_dia;
    this.precio_hora = precio_hora;
    this.precio_semana = precio_semana;
    this.tipo = tipo;
    // this.iva = iva;
    this.nombre = nombre;
    this.precioFormato = this.formatoEuro(this.precio);
  }

  set iva(n) {
    this.iva = n;
  }

<<<<<<< HEAD
=======
  coste(ndays) {
    return this.precio_dia * ndays;
  }

>>>>>>> aaddd9cc1f416760fda567779f5fb005303ead4c
  formatoEuro(precio) {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
      useGrouping: "always",
    }).format(precio);
  }

<<<<<<< HEAD
//   calcularPresupuesto({
//     dias,
//     extras = [],
//     esSocio = false,
//     temporada = "alta",
//   }) {
//     let precioFinal = calcularPrecioFinal(dias, this.tipo, extras);
//     let descuentoSobreFinal = calcularDescuentoTotal(
//       precioFinal,
//       dias,
//       esSocio,
//       temporada,
//     );
//     return redondear(descuentoSobreFinal);
//   }

//   calcularPrecioFinal(dias, extras = []) {
//     const fecha = new Date();
//     let diaSemanaActual = fecha.getUTCDay();
//     let totalDias = diaSemanaActual + dias;
//     let precioTotal = 0;
//     while (diaSemanaActual < totalDias) {
//       let diaActualBucle = diaSemanaActual % 7;
//       if (diaActualBucle == 0 || diaActualBucle == 6) {
//         precioTotal += calcularSuplemento(
//           obtenerPrecioTipo(this.tipo),
//           SUPLEMENTO_FINDE,
//         );
//       } else {
//         precioTotal += obtenerPrecioTipo(this.tipo);
//       }
//       ++diaSemanaActual;
//     }
//     return precioTotal + calcularExtras(extras);
//   }

//   calcularExtras(extras) {
//     let total = 0;
//     extras.forEach((elementoExtra) => {
//       const precioExtra = configuracionPrecios.precios.extras[elementoExtra];
//       if (typeof precioExtra === "number") total += precioExtra;
//     });
//     return total;
//   }

//   obtenerPrecioTipo() {
//     const precioTipo = configuracionPrecios.precios.tipoBici[this.tipo];
//     return typeof precioTipo === "number" ? precioTipo : 0;
//   }
}
=======
  //   calcularPresupuesto({
  //     dias,
  //     extras = [],
  //     esSocio = false,
  //     temporada = "alta",
  //   }) {
  //     let precioFinal = calcularPrecioFinal(dias, this.tipo, extras);
  //     let descuentoSobreFinal = calcularDescuentoTotal(
  //       precioFinal,
  //       dias,
  //       esSocio,
  //       temporada,
  //     );
  //     return redondear(descuentoSobreFinal);
  //   }

  //   calcularPrecioFinal(dias, extras = []) {
  //     const fecha = new Date();
  //     let diaSemanaActual = fecha.getUTCDay();
  //     let totalDias = diaSemanaActual + dias;
  //     let precioTotal = 0;
  //     while (diaSemanaActual < totalDias) {
  //       let diaActualBucle = diaSemanaActual % 7;
  //       if (diaActualBucle == 0 || diaActualBucle == 6) {
  //         precioTotal += calcularSuplemento(
  //           obtenerPrecioTipo(this.tipo),
  //           SUPLEMENTO_FINDE,
  //         );
  //       } else {
  //         precioTotal += obtenerPrecioTipo(this.tipo);
  //       }
  //       ++diaSemanaActual;
  //     }
  //     return precioTotal + calcularExtras(extras);
  //   }

  //   calcularExtras(extras) {
  //     let total = 0;
  //     extras.forEach((elementoExtra) => {
  //       const precioExtra = configuracionPrecios.precios.extras[elementoExtra];
  //       if (typeof precioExtra === "number") total += precioExtra;
  //     });
  //     return total;
  //   }

  //   obtenerPrecioTipo() {
  //     const precioTipo = configuracionPrecios.precios.tipoBici[this.tipo];
  //     return typeof precioTipo === "number" ? precioTipo : 0;
  //   }
}

export class BiciElectrica extends Bici {
  constructor() {
    super();
  }
}
export default { Bici, BiciElectrica };
>>>>>>> aaddd9cc1f416760fda567779f5fb005303ead4c
