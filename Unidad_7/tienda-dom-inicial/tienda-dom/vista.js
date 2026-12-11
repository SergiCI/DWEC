import {  } from "servicio-productos.js";
// vista.js
// =====================================================================
// FUNCIONES DE LA VISTA
// Solo saben pintar en la página: no calculan nada sobre los productos
// (eso lo hace el servicio) y ninguna usa la variable inventario.
//
// Las firmas ya están escritas. Programa cada función cuando la necesites
// en main.js. Puedes añadir más si lo ves útil.
// =====================================================================

/**
 * Da formato de euros a un número: 4435.73 → "4435,73 €".
 * (Se entrega hecha: toLocaleString con estilo 'currency' pone la coma
 * decimal, dos decimales y el símbolo del euro.)
 * @param {number} numero
 * @returns {string}
 */
export const formatearPrecio = (numero) =>
  numero.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

// Ejercicio 4 · crearElemento y mostrarLista
export const crearElemento = (etiqueta, texto = '', clase = '') => {
  const el = document.createElement(etiqueta);
  if (texto !== '') el.textContent = texto;
  if (clase !== '') el.className = clase;
  return el;
};

export const mostrarLista = (contenedor, items, mensajeVacio = 'Sin resultados') => {
  contenedor.textContent = '';
  if (!Array.isArray(items) || items.length === 0) {
    contenedor.appendChild(crearElemento('li', mensajeVacio));
    return;
  }
  items.forEach((texto) => {
    contenedor.appendChild(crearElemento('li', String(texto)));
  });
};

// Ejercicio 7 · mostrarPares (<dl> con <dt> y <dd>)
export const mostrarPares = (dl, pares) => {
  dl.textContent = '';
  pares.forEach(([clave, valor]) => {
    dl.appendChild(crearElemento('dt', String(clave)));
    dl.appendChild(crearElemento('dd', String(valor)));
  });
};

// Ejercicio 9 · rellenarSelect
export const rellenarSelect = (select, opciones, incluirTodas = false) => {
  select.textContent = '';
  if (incluirTodas) {
    const optTodas = document.createElement('option');
    optTodas.value = 'todas';
    optTodas.textContent = 'Todas las categorías';
    select.appendChild(optTodas);
  }
  opciones.forEach((cat) => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
};

// Ejercicio 11 · mostrarTablaPares
export const mostrarTablaPares = (tabla, filas) => {
  tabla.textContent = '';
  filas.forEach(([etiqueta, valor]) => {
    const tr = tabla.insertRow();
    const celdaClave = tr.insertCell();
    const celdaValor = tr.insertCell();
    celdaClave.textContent = etiqueta;
    celdaValor.textContent = valor;
  });
};

// Parte 2 · Mensajes en #mensaje-tabla
export const mostrarMensaje = (elemento, texto, esValido = true) => {
  elemento.textContent = texto;
  elemento.classList.remove('valido', 'error');
  elemento.classList.add(esValido ? 'valido' : 'error');
};

// Ejercicio 15 y 19 · ponerInsignia (añadir o quitar sin duplicar)
export const ponerInsignia = (celdaNombre, activa = true) => {
  const existente = celdaNombre.querySelector('.insignia');
  if (activa) {
    if (!existente) {
      celdaNombre.appendChild(crearElemento('span', 'Oferta', 'insignia'));
    }
  } else if (existente) {
    existente.remove();
  }
};