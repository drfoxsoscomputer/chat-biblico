import { describe, expect, it } from 'vitest';
import { parsearRespuesta, parsearError } from '../src/parse.js';

describe('parseo de respuestas de Gemini', () => {
  it('usa output_text cuando viene en la respuesta', () => {
    const respuesta = { output_text: 'Hola, soy David.' };
    expect(parsearRespuesta(respuesta)).toBe('Hola, soy David.');
  });

  it('cae al último paso de texto cuando no hay output_text', () => {
    const respuesta = {
      steps: [
        { type: 'model_output', content: [{ type: 'text', text: 'Primero.' }] },
        { type: 'model_output', content: [{ type: 'text', text: 'Segundo.' }] },
      ],
    };
    expect(parsearRespuesta(respuesta)).toBe('Segundo.');
  });

  it('devuelve un mensaje en español para errores de la API', () => {
    expect(parsearError(new Error('Input blocked: safety'))).toContain('bloqueó');
    expect(parsearError(new Error('missing API key'))).toContain('configuración');
  });
});
