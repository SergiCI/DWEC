// Ejercicio 6 · Varias peticiones a la vez
const pedirJSON = async (url, opciones = {}) => {
  const respuesta = await fetch(url, opciones);
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status} al pedir ${url}`);
  return respuesta.json();
};

const segundosDesde = (inicio) => ((Date.now() - inicio) / 1000).toFixed(1);

const personaje = await pedirJSON('https://rickandmortyapi.com/api/character/1');
const urls = personaje.episode.slice(0, 5);

console.log('--- a) Una detrás de otra');
let inicio = Date.now();
for (const url of urls) {
  await pedirJSON(url);
}
console.log(`Una detrás de otra: ${segundosDesde(inicio)} s`);

console.log('--- b) Todas a la vez con Promise.all');
inicio = Date.now();
const episodios = await Promise.all(urls.map((url) => pedirJSON(url)));
console.log(`Con Promise.all: ${segundosDesde(inicio)} s`);
for (const episodio of episodios) {
  console.log(`${episodio.episode} · ${episodio.name}`);
}

console.log('--- c) Si una falla, allSettled sigue');
const urlsMezcladas = [urls[0], 'https://rickandmortyapi.com/api/episode/99999', urls[1]];
const resultados = await Promise.allSettled(urlsMezcladas.map((url) => pedirJSON(url)));
for (const resultado of resultados) {
  if (resultado.status === 'fulfilled') {
    console.log(`✔ ${resultado.value.name}`);
  } else {
    console.log(`✘ ${resultado.reason.message}`);
  }
}

/*
Respuestas:
- Con el bucle, cada petición espera a que termine la anterior: el tiempo total es la
  suma de todas. Con Promise.all las cinco salen a la vez y el tiempo total es,
  aproximadamente, el de la más lenta.
- Si una fallara, Promise.all se rechazaría en cuanto fallase esa, y perderíamos los
  resultados de las demás (aunque hubieran ido bien). allSettled espera a todas y nos
  dice cuáles se cumplieron y cuáles no.
*/
