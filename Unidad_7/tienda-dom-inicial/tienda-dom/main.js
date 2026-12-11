// main.js
import { productos, CATEGORIAS } from './productos.js';
import {
  calcularValorAlmacen as valorAlmacen,
  precioMedio,
  obtenerProductoMasCaro as productoMasCaro,
  contarPorCategoria,
  productosAgotados,
  productosEnOferta,
  obtenerProductoPorId,
  buscarPorNombre as buscarProductos,
  filtrarPorCategoria,
  ordenarProductos,
  obtenerResumenTienda as resumenTienda,
  validarProducto,
  agregarProducto,
  eliminarProducto,
  venderProducto,
  reponerStock,
  aplicarDescuentoCategoria as aplicarDescuento,
  alternarOferta as cambiarOferta,
} from './servicio-productos.js';
import {
  formatearPrecio,
  crearElemento,
  mostrarLista,
  mostrarPares,
  rellenarSelect,
  mostrarTablaPares,
  mostrarMensaje,
  ponerInsignia,
} from './vista.js';

let inventario = productos;

// =====================================================================
// PARTE 1 · MOSTRAR LO QUE DEVUELVEN LAS FUNCIONES
// =====================================================================

// Ejercicio 1 · Valor del almacén (modelo)
document.getElementById('btn-valor').addEventListener('click', () => {
  const valor = valorAlmacen(inventario);
  document.getElementById('salida-valor').textContent = formatearPrecio(valor);
});

// Ejercicio 2 · Precio medio
document.getElementById('btn-media').addEventListener('click', () => {
  const media = precioMedio(inventario);
  document.getElementById('salida-media').textContent = formatearPrecio(media);
});

// Ejercicio 3 · Producto más caro
document.getElementById('btn-caro').addEventListener('click', () => {
  const salida = document.getElementById('salida-caro');
  const caro = productoMasCaro(inventario);
  salida.textContent = caro
    ? `${caro.nombre} · ${formatearPrecio(caro.precio)}`
    : 'No hay productos';
});

// Ejercicio 4 · Productos por categoría
document.getElementById('btn-categorias').addEventListener('click', () => {
  const conteo = contarPorCategoria(inventario);
  const items = Object.entries(conteo).map(([cat, cant]) => `${cat}: ${cant}`);
  mostrarLista(document.getElementById('lista-categorias'), items, 'Sin categorías');
});

// Ejercicio 5 · Productos agotados
document.getElementById('btn-agotados').addEventListener('click', () => {
  const agotados = productosAgotados(inventario);
  const nombres = agotados.map((p) => p.nombre);
  mostrarLista(document.getElementById('lista-agotados'), nombres, 'No hay productos agotados');
});

// Ejercicio 6 · Productos en oferta
document.getElementById('btn-ofertas').addEventListener('click', () => {
  const ofertas = productosEnOferta(inventario);
  const textos = ofertas.map((p) => `${p.nombre} · ${formatearPrecio(p.precio)}`);
  mostrarLista(document.getElementById('lista-ofertas'), textos, 'No hay productos en oferta');
});

// Ejercicio 7 · Ficha de un producto
document.getElementById('btn-ficha').addEventListener('click', () => {
  const id = document.getElementById('id-ficha').value.trim();
  const dl = document.getElementById('ficha');
  const prod = obtenerProductoPorId(inventario, id);

  if (!prod) {
    mostrarPares(dl, [['Error', `No existe ningún producto con id ${id}`]]);
    return;
  }

  mostrarPares(dl, [
    ['Nombre', prod.nombre],
    ['Categoría', prod.categoria],
    ['Precio', formatearPrecio(prod.precio)],
    ['Stock', `${prod.stock} uds.`],
    ['En oferta', prod.enOferta ? 'Sí' : 'No'],
  ]);
});

// Ejercicio 8 · Buscar por nombre
document.getElementById('btn-buscar').addEventListener('click', () => {
  const texto = document.getElementById('texto-busqueda').value.trim();
  const encontrados = texto === '' ? inventario : buscarProductos(inventario, texto);
  const nombres = encontrados.map((p) => p.nombre);
  mostrarLista(document.getElementById('lista-busqueda'), nombres, 'Sin resultados');
});

// Ejercicio 9 · Filtrar por categoría
const selectCategoria = document.getElementById('select-categoria');
rellenarSelect(selectCategoria, CATEGORIAS, true);

document.getElementById('btn-filtrar').addEventListener('click', () => {
  const cat = selectCategoria.value;
  const filtrados = cat === 'todas' ? inventario : filtrarPorCategoria(inventario, cat);
  const nombres = filtrados.map((p) => p.nombre);
  mostrarLista(document.getElementById('lista-filtrada'), nombres, 'Sin resultados');
});

// Ejercicio 10 · Ordenar la lista
document.querySelectorAll('.btn-ordenar').forEach((boton) => {
  boton.addEventListener('click', () => {
    const campo = boton.dataset.campo;
    const ordenados = ordenarProductos(inventario, campo, 'asc');
    const items = ordenados.map((p) =>
      campo === 'stock'
        ? `${p.nombre} (${p.stock} uds.)`
        : `${p.nombre} · ${formatearPrecio(p.precio)}`
    );
    mostrarLista(document.getElementById('lista-ordenada'), items, 'Sin resultados');
  });
});

// Ejercicio 11 · Resumen de la tienda
const ETIQUETAS_RESUMEN = {
  totalProductos: 'Productos',
  unidadesTotales: 'Unidades en stock',
  agotados: 'Agotados',
  enOferta: 'En oferta',
  valorAlmacen: 'Valor del almacén',
  precioMedio: 'Precio medio',
};

document.getElementById('btn-resumen').addEventListener('click', () => {
  const resumen = resumenTienda(inventario);
  const filas = Object.entries(resumen)
    .filter(([clave]) => clave in ETIQUETAS_RESUMEN)
    .map(([clave, valor]) => {
      const textoValor =
        clave === 'valorAlmacen' || clave === 'precioMedio'
          ? formatearPrecio(valor)
          : String(valor);
      return [ETIQUETAS_RESUMEN[clave], textoValor];
    });
  mostrarTablaPares(document.getElementById('tabla-resumen'), filas);
});

// Ejercicio 12 · Alta de un producto
const selectAltaCategoria = document.getElementById('alta-categoria');
rellenarSelect(selectAltaCategoria, CATEGORIAS, false);

document.getElementById('btn-alta').addEventListener('click', () => {
  const salidaAlta = document.getElementById('salida-alta');
  const siguienteId =
    inventario.length > 0 ? Math.max(...inventario.map((p) => Number(p.id) || 0)) + 1 : 1;

  const candidato = {
    id: siguienteId,
    nombre: document.getElementById('alta-nombre').value.trim(),
    categoria: selectAltaCategoria.value,
    precio: Number(document.getElementById('alta-precio').value),
    stock: Number(document.getElementById('alta-stock').value),
    enOferta: false,
  };

  const errores = validarProducto(inventario, candidato);
  if (errores.length > 0) {
    mostrarLista(salidaAlta, errores);
    salidaAlta.querySelectorAll('li').forEach((li) => li.classList.add('invalido'));
    return;
  }

  inventario = agregarProducto(inventario, candidato);
  const creado = obtenerProductoPorId(inventario, siguienteId) ?? inventario[inventario.length - 1];
  salidaAlta.textContent = '';
  salidaAlta.appendChild(
    crearElemento('p', `Alta correcta: ${creado.nombre} con id ${creado.id}`, 'valido')
  );
  pintarTabla(inventario);
});

// =====================================================================
// PARTE 2 · MODIFICAR LA TABLA DEL ALMACÉN
// =====================================================================

const cuerpoTabla = document.querySelector('#tabla-productos tbody');
const mensajeTabla = document.getElementById('mensaje-tabla');

// Ejercicio 13 · crearFila y pintarTabla
export const crearFila = (producto) => {
  const tr = document.createElement('tr');
  tr.dataset.id = producto.id;

  tr.appendChild(crearElemento('td', String(producto.id)));
  tr.appendChild(crearElemento('td', producto.nombre, 'celda-nombre'));
  tr.appendChild(crearElemento('td', producto.categoria));
  tr.appendChild(crearElemento('td', formatearPrecio(producto.precio), 'celda-precio'));
  tr.appendChild(crearElemento('td', String(producto.stock), 'celda-stock'));

  return tr;
};

export const pintarTabla = (lista) => {
  cuerpoTabla.textContent = '';
  lista.forEach((prod) => {
    cuerpoTabla.appendChild(crearFila(prod));
  });
};

const buscarFilaPorId = (id) => cuerpoTabla.querySelector(`tr[data-id="${id}"]`);

// Ejercicio 14 · Marcar los agotados
const marcarAgotados = () => {
  const idsAgotados = new Set(productosAgotados(inventario).map((p) => String(p.id)));
  cuerpoTabla.querySelectorAll('tr').forEach((fila) => {
    fila.classList.toggle('agotado', idsAgotados.has(fila.dataset.id));
  });
};

document.getElementById('btn-marcar-agotados').addEventListener('click', () => {
  marcarAgotados();
  mostrarMensaje(mensajeTabla, 'Productos agotados marcados.', true);
});

// Ejercicio 15 · Insignias de oferta
document.getElementById('btn-insignias').addEventListener('click', () => {
  const enOferta = productosEnOferta(inventario);
  enOferta.forEach((prod) => {
    const fila = buscarFilaPorId(prod.id);
    if (!fila) return;
    ponerInsignia(fila.querySelector('.celda-nombre'), true);
  });
  mostrarMensaje(mensajeTabla, 'Insignias de oferta actualizadas.', true);
});

// Ejercicio 16 · Retirar un producto
document.getElementById('btn-eliminar').addEventListener('click', () => {
  const id = document.getElementById('id-eliminar').value.trim();
  const prod = obtenerProductoPorId(inventario, id);

  if (!prod) {
    mostrarMensaje(mensajeTabla, `No existe ningún producto con id ${id}`, false);
    return;
  }

  inventario = eliminarProducto(inventario, id);
  const fila = buscarFilaPorId(id);
  if (fila) fila.remove();
  mostrarMensaje(mensajeTabla, `Retirado: ${prod.nombre}`, true);
});

// Ejercicio 17 · Vender y reponer (función compartida)
const gestionarStock = (operacion, esVenta) => {
  const id = document.getElementById('id-stock').value.trim();
  const cantidad = Number(document.getElementById('cantidad-stock').value);
  const prodActual = obtenerProductoPorId(inventario, id);

  if (!prodActual) {
    mostrarMensaje(mensajeTabla, `No existe ningún producto con id ${id}`, false);
    return;
  }

  const nuevoInventario = operacion(inventario, id, cantidad);
  const prodActualizado = obtenerProductoPorId(nuevoInventario, id);

  if (!prodActualizado || prodActualizado.stock === prodActual.stock) {
    const msg = esVenta
      ? `No se pueden vender ${cantidad} uds. de ${prodActual.nombre} (stock: ${prodActual.stock}).`
      : `No se pueden reponer ${cantidad} uds. en ${prodActual.nombre}.`;
    mostrarMensaje(mensajeTabla, msg, false);
    return;
  }

  inventario = nuevoInventario;
  const fila = buscarFilaPorId(id);
  if (fila) {
    fila.querySelector('.celda-stock').textContent = String(prodActualizado.stock);
  }
  marcarAgotados();

  const textoOk = esVenta
    ? `${prodActualizado.nombre}: ahora hay ${prodActualizado.stock} uds.`
    : `${prodActualizado.nombre}: ahora tiene ${prodActualizado.stock} uds.`;
  mostrarMensaje(mensajeTabla, textoOk, true);
};

document.getElementById('btn-vender').addEventListener('click', () => {
  gestionarStock(venderProducto, true);
});

document.getElementById('btn-reponer').addEventListener('click', () => {
  gestionarStock(reponerStock, false);
});

// Ejercicio 18 · Rebajas por categoría
const selectDescuentoCat = document.getElementById('descuento-categoria');
rellenarSelect(selectDescuentoCat, CATEGORIAS, false);

document.getElementById('btn-descuento').addEventListener('click', () => {
  const categoria = selectDescuentoCat.value;
  const porcentaje = Number(document.getElementById('descuento-porcentaje').value);

  const nuevoInventario = aplicarDescuento(inventario, categoria, porcentaje);
  const huboCambio = nuevoInventario.some((prod, idx) => prod.precio !== inventario[idx]?.precio);

  if (!huboCambio) {
    mostrarMensaje(mensajeTabla, 'El porcentaje debe estar entre 1 y 100.', false);
    return;
  }

  inventario = nuevoInventario;
  const afectados = inventario.filter((p) => p.categoria === categoria);
  afectados.forEach((prod) => {
    const fila = buscarFilaPorId(prod.id);
    if (!fila) return;
    const celdaPrecio = fila.querySelector('.celda-precio');
    celdaPrecio.textContent = formatearPrecio(prod.precio);
    celdaPrecio.classList.add('rebajado');
  });

  const detalle = afectados
    .map((p) => `${p.nombre} ${formatearPrecio(p.precio)}`)
    .join(' y ');
  mostrarMensaje(mensajeTabla, `Descuento aplicado (${porcentaje}%): ${detalle}`, true);
});

// Ejercicio 19 · Poner o quitar de oferta
document.getElementById('btn-oferta').addEventListener('click', () => {
  const id = document.getElementById('id-oferta').value.trim();
  const prodPrevio = obtenerProductoPorId(inventario, id);
  if (!prodPrevio) {
    mostrarMensaje(mensajeTabla, `No existe ningún producto con id ${id}`, false);
    return;
  }

  inventario = cambiarOferta(inventario, id);
  const prodActual = obtenerProductoPorId(inventario, id);
  const fila = buscarFilaPorId(id);
  if (fila) {
    ponerInsignia(fila.querySelector('.celda-nombre'), Boolean(prodActual.enOferta));
  }

  const estadoMsg = prodActual.enOferta
    ? `${prodActual.nombre} está en oferta`
    : `${prodActual.nombre} ya no está en oferta`;
  mostrarMensaje(mensajeTabla, estadoMsg, true);
});

// Ejercicio 20 · Ordenar la tabla (reordenando nodos existentes)
document.getElementById('btn-ordenar-tabla').addEventListener('click', () => {
  const campo = document.getElementById('orden-campo').value;
  const orden = document.getElementById('orden-descendente').checked ? 'desc' : 'asc';

  const ordenados = ordenarProductos(inventario, campo, orden);
  ordenados.forEach((prod) => {
    const fila = buscarFilaPorId(prod.id);
    if (fila) cuerpoTabla.appendChild(fila);
  });

  mostrarMensaje(mensajeTabla, `Tabla ordenada por ${campo}.`, true);
});

// Ejercicio 21 · Destacar el más caro
document.getElementById('btn-mas-caro').addEventListener('click', () => {
  cuerpoTabla.querySelectorAll('tr').forEach((fila) => {
    fila.style.backgroundColor = '';
    fila.style.fontWeight = '';
  });

  const caro = productoMasCaro(inventario);
  if (!caro) {
    mostrarMensaje(mensajeTabla, 'No hay productos para destacar.', false);
    return;
  }

  const fila = buscarFilaPorId(caro.id);
  if (fila) {
    fila.style.backgroundColor = '#fff3c4';
    fila.style.fontWeight = 'bold';
  }

  mostrarMensaje(
    mensajeTabla,
    `El más caro es ${caro.nombre} · ${formatearPrecio(caro.precio)}.`,
    true
  );
});

// Ejercicio 22 · Restaurar
document.getElementById('btn-restaurar').addEventListener('click', () => {
  inventario = productos;
  pintarTabla(inventario);
  mostrarMensaje(mensajeTabla, 'Tabla restaurada con los productos originales.', true);
});

// Carga inicial (Ejercicio 13)
pintarTabla(inventario);