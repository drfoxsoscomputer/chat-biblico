export const RUTAS = ['/home', '/chat', '/about'];

export function esRutaValida(ruta) {
  return RUTAS.includes(ruta);
}

export function normalizarRuta(ruta) {
  const sinConsulta = String(ruta ?? '').split('?')[0];
  const sinBarraFinal = sinConsulta.length > 1 ? sinConsulta.replace(/\/+$/, '') : sinConsulta;
  return esRutaValida(sinBarraFinal) ? sinBarraFinal : '/home';
}
