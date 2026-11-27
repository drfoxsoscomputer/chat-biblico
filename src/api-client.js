export async function enviarMensaje(personaje, historial) {
  const respuesta = await fetch('/api/functions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ personaje, historial }),
  });

  if (!respuesta.ok) {
    throw new Error('No se pudo obtener la respuesta del servidor');
  }

  const datos = await respuesta.json();
  return datos.respuesta;
}
