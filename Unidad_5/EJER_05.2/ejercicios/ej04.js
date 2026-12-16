// Ejercicio 4 · Búsqueda con parámetros en la URL
const API = 'https://rickandmortyapi.com/api';

const buscarPersonajes = async (filtros) => {
  const respuesta = await fetch(`${API}/character?${new URLSearchParams(filtros)}`);
  // Esta API responde 404 cuando la búsqueda no encuentra nada: no es un error
  if (respuesta.status === 404) return { total: 0, personajes: [] };
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status} al buscar personajes`);

  const datos = await respuesta.json();
  return { total: datos.info.count, personajes: datos.results };
};

const mostrarBusqueda = async (filtros) => {
  const { total, personajes } = await buscarPersonajes(filtros);
  console.log(`--- ${new URLSearchParams(filtros)} → ${total} resultados`);
  for (const personaje of personajes.slice(0, 3)) {
    console.log(`   · ${personaje.name} (${personaje.species}, ${personaje.status})`);
  }
};

await mostrarBusqueda({ name: 'rick', status: 'alive' });
await mostrarBusqueda({ species: 'alien', gender: 'female' });
await mostrarBusqueda({ name: 'morty smith' });
await mostrarBusqueda({ name: 'zzzz' });

/*
Respuestas:
- URLSearchParams codifica los valores: el espacio de "morty smith" se convierte en
  "morty+smith" (y &, =, tildes... también se codifican). Escrito a mano, la URL quedaría
  mal formada o el servidor podría interpretar mal los parámetros.
- total (info.count) es el número de personajes que cumplen el filtro en toda la API;
  personajes.length es solo cuántos vienen en esta página (como máximo 20).
*/
