// Ejercicio 7 · Escribir datos: POST, PUT, PATCH y DELETE
const API_PERSONAJES = 'https://rickandmortyapi.com/api';
const API_RESENAS = 'https://jsonplaceholder.typicode.com';

const pedirJSON = async (url, opciones = {}) => {
  const respuesta = await fetch(url, opciones);
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status} al pedir ${url}`);
  return respuesta.json();
};

const enviarJSON = (url, metodo, datos) =>
  pedirJSON(url, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });

const personaje = await pedirJSON(`${API_PERSONAJES}/character/2`);
const resena = {
  title: `Reseña de ${personaje.name}`,
  body: `${personaje.name} es de la especie ${personaje.species} y su estado es ${personaje.status}.`,
  userId: 1,
};

const creada = await enviarJSON(`${API_RESENAS}/posts`, 'POST', resena);
console.log(`POST   → ${creada.id} ${creada.title}`);

const reemplazada = await enviarJSON(`${API_RESENAS}/posts/1`, 'PUT', { id: 1, ...resena });
console.log(`PUT    → ${reemplazada.id} ${reemplazada.title}`);

const corregida = await enviarJSON(`${API_RESENAS}/posts/1`, 'PATCH', { title: 'Reseña corregida' });
console.log(`PATCH  → ${corregida.title}`);

const borrado = await fetch(`${API_RESENAS}/posts/1`, { method: 'DELETE' });
console.log(`DELETE → ${borrado.status}`);

const comprobacion = await fetch(`${API_RESENAS}/posts/${creada.id}`);
console.log(`GET /posts/${creada.id} → ${comprobacion.status}`);

/*
Respuestas:
- JSONPlaceholder es una API de pruebas: responde como si hubiera guardado los datos
  (devuelve el id 101), pero no guarda nada. Por eso, al pedir /posts/101, no existe y da 404.
- Para que se guardaran haría falta un servidor real con almacenamiento: uno propio
  (por ejemplo json-server en local, o un backend con base de datos) o una API que sí
  persista los datos.
*/
