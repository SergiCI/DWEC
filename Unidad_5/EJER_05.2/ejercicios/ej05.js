// Ejercicio 5 · Tres formas de fallar
const pedirJSON = async (url) => {
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  return respuesta.json();
};

const explicarError = (error) => {
  if (error instanceof TypeError) return 'Sin conexión o dirección inexistente';
  if (error instanceof SyntaxError) return 'La respuesta no es JSON válido';
  return `El servidor ha respondido con un error (${error.message})`;
};

const API = 'https://rickandmortyapi.com/api';
const pruebas = [
  ['Correcta', `${API}/character/1`],
  ['No existe', `${API}/character/99999`],
  ['Sin conexión', 'https://rickandmortyapi.invalid/api/character/1'],
  ['No es JSON', 'https://rickandmortyapi.com/'],
];

for (const [nombre, url] of pruebas) {
  try {
    const personaje = await pedirJSON(url);
    console.log(`✔ ${nombre} → ${personaje.name}`);
  } catch (error) {
    console.log(`✘ ${nombre} → ${explicarError(error)}`);
  }
}

/*
Respuestas:
- Con el 404 el servidor sí ha contestado: fetch funciona y el Error lo lanzamos nosotros
  (es un Error normal). Sin conexión no llega ninguna respuesta, así que es fetch quien
  rechaza la promesa, y lo hace con un TypeError.
- Textos para el usuario:
  · Sin red: «No hay conexión. Revisa tu conexión a internet y vuelve a intentarlo.»
  · Error del servidor: «No hemos encontrado lo que buscas / el servidor ha fallado. Inténtalo más tarde.»
  · No es JSON: «Hemos recibido una respuesta inesperada del servidor.»
*/
