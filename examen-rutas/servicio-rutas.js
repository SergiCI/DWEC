import { DIFICULTADES, rutas } from "./rutas.js";
// servicio-rutas.js
// =====================================================================
// EXAMEN · SERVICIO DE RUTAS DE SENDERISMO
// Programa aquí las 15 funciones del enunciado.
// Decide tú los parámetros y lo que devuelve cada una.
// Recuerda: funciones puras, sin modificar nunca el array ni las rutas.
// =====================================================================

// ---------------------------------------------------------------------
// Si necesitas funciones auxiliares, escríbelas aquí (sin export)
// ---------------------------------------------------------------------
const mismoId = (idA, idB) => Number(idA) === Number(idB);
const redondear2 = (valor) => Number(Number(valor).toFixed(2));
// =====================================================================
// 1. obtenerRutaPorId
// =====================================================================
export const obtenerRutaPorId = (rutas, id) => {
  const rutaencontrada = rutas.find(rutas => mismoId(rutas.id, id));
  return rutaencontrada ? { ...rutaencontrada } : null;
};

// =====================================================================
// 2. agregarRuta
// =====================================================================
export const agregarRuta = (rutas, nuevaruta) => {
  if (!rutas) {
    nuevaruta.id = 1;
  }
  if (!nuevaruta.realizada) {
    nuevaruta.realizada = false;
  }

  return [...rutas, nuevaruta]
};

// =====================================================================
// 3. eliminarRuta
// =====================================================================
export const eliminarRuta = (rutas, id) => {
  return rutas.filter((r) => !mismoId(r.id, id));
};

// =====================================================================
// 4. actualizarRuta
// =====================================================================
export const actualizarRuta = (rutas, id, cambios) => {
  if (!cambios || typeof cambios !== 'object') {
    return [...rutas];
  }

  return rutas.map((rutas) => {
    if (!mismoId(rutas.id, id)) {
      return { ...rutas };
    }
  });
};

// =====================================================================
// 5. alternarRealizada
// =====================================================================
export const alternarRealizada = (rutas, id, realizada) => {
  return rutas.map((r) => {
    if (!mismoId(r.id, id)) {
      return { ...r };
    }
    const cambioRealizar = typeof realizada === 'boolean' ? realizada : !r.realizada;
    return {
      ...r,
      realizada: cambioRealizar,
    };
  });
};

// =====================================================================
// 6. buscarRutas
// =====================================================================
export const buscarRutas = (rutas, texto = '') => {
  const termino = String(texto).trim().toLowerCase();
  if (termino.length === 0) {
    return rutas.map((r) => ({ ...r }))
  }
  return rutas.filter((ruta) => ruta.nombre.toLowerCase().includes(termino));
};

// =====================================================================
// 7. filtrarPorDificultad
// =====================================================================
export const filtrarPorDificultad = () => {
  if (!dificultad || dificultad === 'Todas') {
    return productos.map((p) => ({ ...p }));
  }
  return productos.filter((producto) => producto.dificultad === dificultad);
};

// =====================================================================
// 8. filtrarPorDistancia
// =====================================================================
export const filtrarPorDistancia = () => {
  const minimo = 1;
  const maximo = 40;
  if (!distanciaKm || distanciaKm <= minimo || distanciaKm >= maximo) {
    return productos.map((p) => ({ ...p }));
  }
  return productos.filter((producto) => producto.distanciaKm === distanciaKm);
};

// =====================================================================
// 9. ordenarRutas
// =====================================================================
export const ordenarRutas = (rutas, campo = 'nombre', orden = 'asc') => {
  const direccion = orden === 'desc' ? -1 : 1;
  return a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' }) * direccion;
};
// =====================================================================
// 10. obtenerProvincias
// =====================================================================
export const obtenerProvincias = (rutas) => {
  const rutasSinRepetir = rutas.some((r) => r.provincia !== provincia)
};

// =====================================================================
// 11. contarPorDificultad
// =====================================================================
export const contarPorDificultad = () => {
  return rutas.reduce((total, ruta) => {
    const dif = ruta.dificultad;
    total[dif] = (total[dif] || 0) + 1;
    return total;
  }, {})
};

// =====================================================================
// 12. kilometrosRealizados
// =====================================================================
export const kilometrosRealizados = () => {
  const total = rutas
  .filter((ruta) => ruta.realizada)
  .reduce((total, ruta) => total + (ruta.distanciaKm ?? ruta.km ?? 0), 0);

  return Number(total.toFixed(1));
};

// =====================================================================
// 13. rutaMasLarga
// =====================================================================
export const rutaMasLarga = (rutas) => {
  if (!Array.isArray(rutas) || rutas.length === 0) {
    return null;
  }
  return rutas.reduce((maxRuta, rutaActual) => {
    const kmMax = maxRuta.distanciakm ?? 0;
    const kmActual = rutaActual.distanciakm ?? 0;
    return kmActual > kmMax ? rutaActual : maxRuta;
  })
};

// =====================================================================
// 14. calcularVelocidades
// =====================================================================
export const calcularVelocidades = () => {
  return rutas.map((ruta) => {
    const distancia = ruta.distanciaKm ?? 0;
    const duracion = ruta.horas ?? 0;
    const velocidad = horas > 0 ? Number((distancia / horas).toFixed(1)) : 0;

    return{
      ...ruta,
      velocidad,
    };
  })
};

// =====================================================================
// 15. resumenRutas
// =====================================================================
export const resumenRutas = () => {
  // Tu código aquí
};
