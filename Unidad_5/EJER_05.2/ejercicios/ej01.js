// Ejercicio 1 · Primer GET y lectura del JSON
const respuesta = await fetch('https://rickandmortyapi.com/api/character/1');
console.log(`Estado: ${respuesta.status} · ok: ${respuesta.ok}`);

const personaje = await respuesta.json();
console.log(`${personaje.name} · ${personaje.status} · ${personaje.species}`);
console.log(`Origen: ${personaje.origin.name}`);
console.log(`Aparece en ${personaje.episode.length} episodios`);
console.log(`Foto: ${personaje.image}`);

/*
Respuesta:
Hay dos esperas distintas. fetch() devuelve una promesa que se cumple cuando llegan
las cabeceras (status, ok...), pero el cuerpo todavía se está descargando.
.json() devuelve otra promesa que se cumple cuando el cuerpo ha llegado entero y se
ha convertido en objeto.
Si quitas el segundo await, "personaje" es una Promise pendiente: personaje.name es
undefined y personaje.origin.name lanza un TypeError (no se puede leer 'name' de undefined).
*/
