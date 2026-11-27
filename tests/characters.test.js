import { describe, expect, it } from 'vitest';
import { OBTENER_PERSONAJES, obtenerPersonaje } from '../src/characters.js';

describe('personajes de la galería', () => {
  it('define cuatro personajes con prompt propio', () => {
    expect(OBTENER_PERSONAJES()).toHaveLength(4);
    for (const personaje of OBTENER_PERSONAJES()) {
      expect(personaje.id).toBeTruthy();
      expect(personaje.nombre).toBeTruthy();
      expect(personaje.systemInstruction.length).toBeGreaterThan(40);
    }
  });

  it('busca un personaje por id y devuelve undefined si no existe', () => {
    expect(obtenerPersonaje('david').nombre).toBe('David');
    expect(obtenerPersonaje('mateo')).toBeUndefined();
  });

  it('todos los prompts prohíben hablar como Dios y piden respuestas cortas', () => {
    for (const personaje of OBTENER_PERSONAJES()) {
      expect(personaje.systemInstruction).toContain('Dios');
      expect(personaje.systemInstruction).toContain('cortas');
    }
  });
});
