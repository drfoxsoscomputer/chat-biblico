export function parsearRespuesta(respuesta) {
  if (typeof respuesta?.output_text === 'string' && respuesta.output_text.trim()) {
    return respuesta.output_text.trim();
  }

  const pasos = Array.isArray(respuesta?.steps) ? respuesta.steps : [];
  const pasoConTexto = pasos
    .slice()
    .reverse()
    .find((paso) => paso?.content?.some?.((parte) => typeof parte?.text === 'string'));

  const texto = pasoConTexto?.content?.find((parte) => typeof parte?.text === 'string')?.text;

  if (!texto || !texto.trim()) {
    throw new Error('La respuesta de Gemini no trajo texto');
  }
  return texto.trim();
}

export function parsearError(error) {
  const mensaje = String(error?.message ?? error ?? '');

  if (/safety|blocked|prohibited|blocklist/i.test(mensaje)) {
    return 'Gemini bloqueó la respuesta por seguridad. Pruebe con otra pregunta.';
  }
  if (/api.?key|credential|auth|unauthorized/i.test(mensaje)) {
    return 'Hay un problema de configuración de la API key en el servidor.';
  }
  return 'No se pudo obtener la respuesta. Intentá de nuevo.';
}
