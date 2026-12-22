import { configuracionPrecios } from '../js/utils/config.js';
import { PresupuestoBicicleta } from "../js/utils/PresupuestoBicicleta.js";

let pruebas = 0;
let fallos = 0;

function check(descripcion, condicion) {
    pruebas++;
    if (condicion) {
        console.log(`✅ PASS: ${descripcion}`);
    } else {
        fallos++;
        console.error(`❌ FAIL: ${descripcion}`);
    }
}

const FechaOriginal = Date;

function fijarDiaUTC(fechaISO) {
    globalThis.Date = class FechaPrueba extends FechaOriginal {
        constructor(...args) {
            super(...(args.length === 0 ? [fechaISO] : args));
        }
    };
}

function restaurarFecha() {
    globalThis.Date = FechaOriginal;
}

function calcularEsperado({ dias, tipo, indiceBici = 0, extras = [], esSocio = false, temporada = "alta" }, diaInicio = 1) {
    const { preciosBase, descuentos } = configuracionPrecios;
    let total = 0;

    for (let offset = 0; offset < dias; offset++) {
        const dia = (diaInicio + offset) % 7;
        const bicis = preciosBase.tipoBici[tipo];
        const bici = Array.isArray(bicis) ? bicis[indiceBici] : bicis;
        const precioBase = bici?.precio ?? 0;
        total += dia === 0 || dia === 6
            ? precioBase * (1 + configuracionPrecios.SUPLEMENTO_FINDE / 100)
            : precioBase;
    }

    extras.forEach(extra => {
        total += preciosBase.extras[extra].precio ?? 0;
    });

    let descuentoDuracion = 0;
    if (dias >= 5 && dias <= 10) descuentoDuracion = descuentos.duracion.cincoDiezDias;
    else if (dias >= 11 && dias <= 20) descuentoDuracion = descuentos.duracion.menosVeinteDias;
    else if (dias > 20) descuentoDuracion = descuentos.duracion.masVeinteDias;

    const descuentoSocio = esSocio ? descuentos.socio : 0;
    const descuentoTemporada = descuentos.temporada[temporada] ?? 0;

    total *= (1 - descuentoDuracion);
    total *= (1 - descuentoSocio);
    total *= (1 - descuentoTemporada);
    return PresupuestoBicicleta.redondear(total);
}

check('1. TARIFA_BASE coincide con el JSON', PresupuestoBicicleta.TARIFA_BASE === configuracionPrecios.TARIFA_BASE);
check('2. TARIFA_BASE es positiva', PresupuestoBicicleta.TARIFA_BASE > 0);
check('3. IVA coincide con el JSON', PresupuestoBicicleta.IVA === configuracionPrecios.IVA);
check('4. IVA es 21%', PresupuestoBicicleta.IVA === 21);
check('5. SUPLEMENTO_FINDE coincide con el JSON', configuracionPrecios.SUPLEMENTO_FINDE === 5);

check('6. redondear 10.556 produce 10.56', PresupuestoBicicleta.redondear(10.556) === 10.56);
check('7. redondear 1.005 evita el error binario', PresupuestoBicicleta.redondear(1.005) === 1.01);
check('8. redondear 2.674 produce 2.67', PresupuestoBicicleta.redondear(2.674) === 2.67);
check('9. redondear 9.999 produce 10', PresupuestoBicicleta.redondear(9.999) === 10);
check('10. redondear acepta 0 decimales', PresupuestoBicicleta.redondear(8.6, 0) === 9);

check('11. formatoEuro usa separador decimal español', PresupuestoBicicleta.formatoEuro(18.15).includes('18,15'));
check('12. formatoEuro incluye el símbolo euro', PresupuestoBicicleta.formatoEuro(18.15).includes('€'));
check('13. formatoEuro muestra cero como 0,00', PresupuestoBicicleta.formatoEuro(0).includes('0,00'));
check('14. formatoEuro muestra 1000 con formato español', PresupuestoBicicleta.formatoEuro(1000).includes('1.000'));
check('15. formatoEuro acepta valores negativos', PresupuestoBicicleta.formatoEuro(-5).includes('-'));

fijarDiaUTC('2024-01-01T12:00:00Z');
check('16. urbana cuesta 15 EUR por día', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", temporada: "alta" }) === 15);
check('17. plegable cuesta 20 EUR por día', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "plegable", temporada: "alta" }) === 20);
check('18. montaña cuesta 25 EUR por día', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "montana", temporada: "alta" }) === 25);
check('19. eléctrica cuesta 35 EUR por día', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "electrica", temporada: "alta" }) === 35);
check('20. tipo inexistente cuesta 0 EUR', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "inexistente", temporada: "alta" }) === 0);
check('20a. se puede calcular el precio de la segunda bici urbana', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", indiceBici: 1, temporada: "alta" }) === 15);

check('21. casco cuesta 3 EUR', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", extras: ["casco"], temporada: "alta" }) === 18);
check('22. agua cuesta 1.50 EUR', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", extras: ["agua"], temporada: "alta" }) === 16.5);
check('23. candado cuesta 2 EUR', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", extras: ["candado"], temporada: "alta" }) === 17);
check('24. soporte móvil cuesta 2.50 EUR', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", extras: ["soporteMovil"], temporada: "alta" }) === 17.5);
check('25. cesta cuesta 3 EUR', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", extras: ["cesta"], temporada: "alta" }) === 18);
check('26. silla bebé cuesta 6 EUR', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", extras: ["sillaBebe"], temporada: "alta" }) === 21);
check('27. seguro robo cuesta 5 EUR', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", extras: ["seguroRobo"], temporada: "alta" }) === 20);
check('28. kit reparación cuesta 3.50 EUR', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", extras: ["kitReparacion"], temporada: "alta" }) === 18.5);
check('29. varios extras se suman', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", extras: ["casco", "agua", "candado"], temporada: "alta" }) === 21.5);
check('30. extra inexistente no altera el total', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", extras: ["inexistente"], temporada: "alta" }) === 15);

fijarDiaUTC('2024-01-06T12:00:00Z');
check('31. sábado aplica suplemento del 5%', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", temporada: "alta" }) === 15.75);
fijarDiaUTC('2024-01-07T12:00:00Z');
check('32. domingo aplica suplemento del 5%', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "montana", temporada: "alta" }) === 26.25);
fijarDiaUTC('2024-01-05T12:00:00Z');
check('33. viernes no aplica fin de semana', PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "electrica", temporada: "alta" }) === 35);

fijarDiaUTC('2024-01-01T12:00:00Z');
check('34. 4 días no tiene descuento por duración',PresupuestoBicicleta.calcularPresupuesto({ dias: 4, tipo: "urbana" }) === calcularEsperado({ dias: 4, tipo: "urbana" }));
check('35. 5 días activa descuento del 10%',PresupuestoBicicleta.calcularPresupuesto({ dias: 5, tipo: "urbana" }) === calcularEsperado({ dias: 5, tipo: "urbana" }));
check('36. 10 días mantiene descuento del 10%',PresupuestoBicicleta.calcularPresupuesto({ dias: 10, tipo: "urbana" }) === calcularEsperado({ dias: 10, tipo: "urbana" }));
check('37. 11 días activa descuento del 20%',PresupuestoBicicleta.calcularPresupuesto({ dias: 11, tipo: "urbana" }) === calcularEsperado({ dias: 11, tipo: "urbana" }));
check('38. 20 días mantiene descuento del 20%',PresupuestoBicicleta.calcularPresupuesto({ dias: 20, tipo: "urbana" }) === calcularEsperado({ dias: 20, tipo: "urbana" }));
check('39. 21 días activa descuento del 30%',PresupuestoBicicleta.calcularPresupuesto({ dias: 21, tipo: "urbana" }) === calcularEsperado({ dias: 21, tipo: "urbana" }));

check('40. socio aplica 10%',PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", esSocio: true }) === calcularEsperado({ dias: 1, tipo: "urbana", esSocio: true }));
check('41. temporada alta no aplica descuento',PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", temporada: "alta" }) === 15);
check('42. temporada media aplica 15%',PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", temporada: "media" }) === 12.75);
check('43. temporada baja aplica 25%',PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", temporada: "baja" }) === 11.25);
check('44. temporada desconocida no aplica descuento',PresupuestoBicicleta.calcularPresupuesto({ dias: 1, tipo: "urbana", temporada: "desconocida" }) === 15);

check('45. duración y socio se combinan',PresupuestoBicicleta.calcularPresupuesto({ dias: 5, tipo: "montana", esSocio: true }) === calcularEsperado({ dias: 5, tipo: "montana", esSocio: true }));
check('46. duración y temporada se combinan',PresupuestoBicicleta.calcularPresupuesto({ dias: 5, tipo: "electrica", temporada: "baja" }) === calcularEsperado({ dias: 5, tipo: "electrica", temporada: "baja" }));
check('47. las tres reglas se combinan',PresupuestoBicicleta.calcularPresupuesto({ dias: 21, tipo: "montana", esSocio: true, temporada: "media", extras: ["casco"] }) === calcularEsperado({ dias: 21, tipo: "montana", esSocio: true, temporada: "media", extras: ["casco"] }));
check('48. extras se aplican antes de descuentos',PresupuestoBicicleta.calcularPresupuesto({ dias: 10, tipo: "urbana", extras: ["agua"], temporada: "baja" }) === calcularEsperado({ dias: 10, tipo: "urbana", extras: ["agua"], temporada: "baja" }));
fijarDiaUTC('2024-01-06T12:00:00Z');
check('49. fin de semana y descuento se combinan',PresupuestoBicicleta.calcularPresupuesto({ dias: 5, tipo: "plegable", esSocio: true, temporada: "media" }) === calcularEsperado({ dias: 5, tipo: "plegable", esSocio: true, temporada: "media" }, 6));
fijarDiaUTC('2024-01-01T12:00:00Z');
check('50. caso completo con extras múltiples',PresupuestoBicicleta.calcularPresupuesto({ dias: 21, tipo: "electrica", extras: ["casco", "agua", "candado"], esSocio: true, temporada: "baja" }) === calcularEsperado({ dias: 21, tipo: "electrica", extras: ["casco", "agua", "candado"], esSocio: true, temporada: "baja" }));
check('51. temporada alta mantiene el precio base',PresupuestoBicicleta.calcularPresupuesto({ dias: 3, tipo: "montana", extras: ["agua"], temporada: "alta" }) === calcularEsperado({ dias: 3, tipo: "montana", extras: ["agua"], temporada: "alta" }));
check('52. temporada media aplica 15% sobre todo el alquiler',PresupuestoBicicleta.calcularPresupuesto({ dias: 4, tipo: "plegable", extras: ["casco"], temporada: "media" }) === calcularEsperado({ dias: 4, tipo: "plegable", extras: ["casco"], temporada: "media" }));
check('53. temporada baja aplica 25% sobre todo el alquiler',PresupuestoBicicleta.calcularPresupuesto({ dias: 4, tipo: "electrica", extras: ["candado"], temporada: "baja" }) === calcularEsperado({ dias: 4, tipo: "electrica", extras: ["candado"], temporada: "baja" }));

restaurarFecha();
console.log(`\nResumen: ${pruebas} pruebas, ${fallos} fallos.`);