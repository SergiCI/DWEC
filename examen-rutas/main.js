// main.js
// Prueba aquí tus funciones, de una en una, con console.log.
// Ejecutar: node main.js

import { rutas } from './rutas.js';
import { obtenerRutaPorId } from './servicio-rutas.js';
import { agregarRuta } from './servicio-rutas.js';
import { eliminarRuta } from './servicio-rutas.js';
import { actualizarRuta } from './servicio-rutas.js';
import { alternarRealizada } from './servicio-rutas.js';
import { buscarRutas } from './servicio-rutas.js';
import { filtrarPorDificultad } from './servicio-rutas.js';
import { filtrarPorDistancia } from './servicio-rutas.js';
import { ordenarRutas } from './servicio-rutas.js';
import { obtenerProvincias } from './servicio-rutas.js';
import { contarPorDificultad } from './servicio-rutas.js';
import { kilometrosRealizados } from './servicio-rutas.js';
import { rutaMasLarga } from './servicio-rutas.js';
import { calcularVelocidades } from './servicio-rutas.js';
import { resumenRutas } from './servicio-rutas.js';


// Espero: la ruta «Río Borosa»
console.log(obtenerRutaPorId(rutas, 9));
// console.log(obtenerRutaPorId(rutas, 99));
// console.log(agregarRuta(rutas,{id: 21}));
// console.log(eliminarRuta(21));
// console.log(actualizarRuta(rutas, 20, {realizada: false}).length)
// console.log(alternarRealizada())
console.log(buscarRutas(rutas, 'Lagos de Covadonga'))
console.log(dificultad(filtrarPorDificultad(rutas, 'Media')))
console.log(filtrarPorDistancia())
console.log(ordenarRutas())
console.log()
console.log()
console.log()
console.log()
console.log()
console.log()
console.log()
console.log()
console.log()