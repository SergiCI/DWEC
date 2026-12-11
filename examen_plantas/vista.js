// vista.js — PARTE B: lo programas tú.
// La vista SOLO pinta: recibe datos y los coloca en la página.
// No guarda datos, no modifica el array de plantas y no llama a las funciones que cambian la lista.
// Puedes usar innerHTML con plantillas literales (`...${dato}...`) o createElement.

import { necesitaRiego } from "./servicio-huerto";


export function pintarTabla(lista, cuerpoTabla) {
  cuerpoTabla.innerHTML = '';

  for (const planta of lista) {
    const sedienta = necesitaRiego(planta);
    const claseFila = sedienta ? 'class = "sedienta"' : '';
    const estadoTexto = sedienta ? 'Sedienta' : 'Bien';
    const enFlorTexto = planta.enFlor ? 'Si' : 'No';
    cuerpoTabla.innerHTML += `
    <tr ${claseFila}>
      <td>${planta.nombre}</td>
      <td>${planta.tipo}</td>
      <td>${necesitaRiego(planta.diasSinRegar)}</td>
      <td>${planta.frecuenciaDeRiego}</td>
      <td>${enFlorTexto}</td>
      <td class= "estado">${estadoTexto}</td>
      <td>
        <button data-accion="regar" data-id="${p.id}">Regar</button>
        <button data-accion="arrancar" data-id="${p.id}">Arrancar</button>
      </td>
    </tr>`;
  }
}


export function pintarResumen(mostradas, total, sedientas, elemento) {
  elemento.textContent = `Mostrando ${mostradas} de ${total} plantas , Necesitan riego: ${sedientas}`;
}


export function pintarPorTipo(conteo, elemento) {
  const partes = [];
  for (const tipo in conteo) {
    partes.push(`${tipo} ${conteo[tipo]}`);
  }
  if (partes.length === 0) {
    elemento.textContent = `Por tipo : sin plantas`;
    return;
  }

  elemento.textContent = `Por tipo: ${partes.join(' ')}`
}
