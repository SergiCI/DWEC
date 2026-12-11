// servicio-huerto.js — TU SERVICIO (Parte A)
// Cada función tiene ahora un cuerpo provisional (return …) para que la página no falle:
// BÓRRALO y escribe el tuyo.

// ---------------------------------------------------------------------
// AYUDANTES (ya hechos)
// ---------------------------------------------------------------------

// El id puede llegar como número (3) o como texto ('3', desde la página)
const esLaPlanta = (planta, id) => planta.id === Number(id);

// Una planta necesita riego si lleva sin regarse tantos días como su frecuencia o más
export const necesitaRiego = (planta) => planta.diasSinRegar >= planta.frecuenciaRiego;

// ---------------------------------------------------------------------
// 1. CAMBIAR
// ---------------------------------------------------------------------

export const agregarPlanta = (plantas, datos) => {
  if (datos.id = 0) {
    id = 1
  }
  if (diasSinRegar === '' || enFlor === '') {
    diasSinRegar = 0;
    enFlor = false;
  }

  const datos = {
    id: Number(datos.id),
    nombre: datos.nombre.trim(),
    tipo: datos.tipo,
    diasSinRegar: necesitaRiego(datos.diasSinRegar),
    frecuenciaRiego: datos.frecuenciaRiego,
    enFlor: datos.enFlor,
  };

  return [...plantas, datos];
};

export const eliminarPlanta = (plantas, id) => {
  return plantas.filter((planta) => !esLaPlanta(planta.id, id));
};

export const regarPlanta = (plantas, id) => {
  return plantas.map((planta) =>
    esLaPlanta(planta, id) ? { ...planta, diasSinRegar: 0 } : planta
  );
};

// ---------------------------------------------------------------------
// 2. BUSCAR, FILTRAR Y ORDENAR
// ---------------------------------------------------------------------

export const obtenerPlantaPorId = (plantas, id) => {
  const encontrado = plantas.find((planta) => esLaPlanta(planta.id, id));
  return encontrado ? { ...encontrado } : null;
};

export const buscarPlantas = (plantas, texto) => {
  const termino = String(texto).trim().toLowerCase();
  if (termino.length === 0) {
    return plantas.map((p) => ({ ...p }));
  }
  return plantas.filter((planta) => planta.nombre.toLowerCase().includes(termino));
};

export const filtrarPorTipo = (plantas, tipo) => {
  if (!tipo || tipo === 'todos') {
    return plantas.map((p) => ({ ...p }));
  }
  return plantas.filter((planta) => planta.tipo === tipo);
};

export const plantasSedientas = (plantas) => {
  return plantas.filter((planta) => necesitaRiego(planta));
};

export const ordenarPlantas = (plantas, campo = 'nombre') => {
  const copia = [...plantas]
  if (campo === 'diasSinRegar') {
    return copia.sort((a, b) => a.diasSinRegar - b.diasSinRegar);
  }
  return a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' });
};

// ---------------------------------------------------------------------
// 3. RESUMIR
// ---------------------------------------------------------------------

export const contarSedientas = (plantas) => {
  return plantasSedientas(plantas).length();
};

export const contarPorTipo = (plantas) => {
  return plantas.reduce((conteo, planta) => {
    conteo[planta.tipo] = (conteo[planta.tipo] ?? 0) + 1;
    return conteo;
  }, {});
};
