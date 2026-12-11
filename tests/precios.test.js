import { TARIFA_BASE, IVA, redondear, formatoEuro, calcularPresupuesto } from '../js/precios.js';

function check(descripcion, condicion) {
    if (condicion) {
        console.log(`✅ PASS: ${descripcion}`);

    } else {        
        console.error(`❌ FAIL: ${descripcion}`)
        //throw new RangeError("Out of bounds!");
    }
}

check('TARIFA_BASE es un número positivo', TARIFA_BASE > 0);
check('IVA es 21%', IVA === 21);
check('redondear ajusta a 2 decimales correctamente', redondear(10.556) === 10.56);
check('redondear evita errores de punto flotante', redondear(1.005) === 1.01);
check('formatoEuro devuelve formato español con símbolo €', formatoEuro(18.15).includes('18,15') && formatoEuro(18.15).includes('€'));

try {
    let ej0 = {dias: 3, tipo: "montaña", extras: ["casco", "agua"]}
    let ej1 = {dias: 5, tipo: "electrica", extras: ["casco"]};
    let ej2 = {dias: 2, tipo: "urbana", extras: []};
    let ej3 = {dias: 4, tipo: "plegable", extras: ["agua"]};

    check('ej0', calcularPresupuesto(ej0) === 56);
    check('ej1', calcularPresupuesto(ej1) === 57);
    check('ej2', calcularPresupuesto(ej2) === 10.5);
    check('ej3', calcularPresupuesto(ej3) === 87);
} catch (e) {
    console.log(e);
}
