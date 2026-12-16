// Ejercicio 3 · Un personaje por su id (y el 404)
const API = 'https://rickandmortyapi.com/api';

const obtenerPersonaje = async (id) => {
  const respuesta = await fetch(`${API}/character/${id}`);
  if (!respuesta.ok) {
    const cuerpo = await respuesta.json();
    throw new Error(`HTTP ${respuesta.status} · ${cuerpo.error}`);
  }
  return respuesta.json();
};

console.log('--- a) Uno a uno');
for (const id of [1, 2, 99999]) {
  try {
    const personaje = await obtenerPersonaje(id);
    console.log(`✔ ${id} · ${personaje.name}`);
  } catch (error) {
    console.log(`✘ ${id} · ${error.message}`);
  }
}

console.log('--- b) Varios en una sola petición');
const personajes = await obtenerPersonaje('1,2,3');
console.log(personajes.map((personaje) => personaje.name).join(', '));

/*
Respuesta:
fetch solo rechaza la promesa cuando no puede completar la petición (sin red, dirección
inexistente...). Con el id 99999 el servidor sí responde, aunque sea con un 404: para fetch
la comunicación ha ido bien. Decidir que un 404 es un error es cosa nuestra, por eso
comprobamos respuesta.ok y lanzamos el Error nosotros.
*/
