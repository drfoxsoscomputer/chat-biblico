import { describe, expect, it } from 'vitest';
import { esRutaValida, normalizarRuta } from '../src/router.js';

describe('router History API', () => {
  it('acepta solo las tres vistas de la consigna', () => {
    expect(esRutaValida('/home')).toBe(true);
    expect(esRutaValida('/chat')).toBe(true);
    expect(esRutaValida('/about')).toBe(true);
    expect(esRutaValida('/nope')).toBe(false);
  });

  it('normaliza rutas desconocidas a /home', () => {
    expect(normalizarRuta('/nope')).toBe('/home');
    expect(normalizarRuta('/')).toBe('/home');
    expect(normalizarRuta('/chat?x=1')).toBe('/chat');
  });
});
