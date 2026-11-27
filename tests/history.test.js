import { describe, expect, it } from 'vitest';
import {
  agregarMensaje,
  crearHistorial,
  obtenerHistorial,
  serializarHistorial,
} from '../src/history.js';

describe('historial por personaje', () => {
  it('mantiene conversaciones separadas al cambiar de personaje', () => {
    const historial = crearHistorial();

    agregarMensaje(historial, 'david', 'user', 'Hola David');
    agregarMensaje(historial, 'daniel', 'user', 'Hola Daniel');

    expect(obtenerHistorial(historial, 'david')).toHaveLength(1);
    expect(obtenerHistorial(historial, 'daniel')).toHaveLength(1);
    expect(obtenerHistorial(historial, 'david')[0].texto).toBe('Hola David');
    expect(obtenerHistorial(historial, 'daniel')[0].texto).toBe('Hola Daniel');
  });

  it('serializa el historial completo en pasos de la Interactions API', () => {
    const historial = crearHistorial();

    agregarMensaje(historial, 'ester', 'user', '¿Qué hago?');
    agregarMensaje(historial, 'ester', 'assistant', 'Da el paso.');

    expect(serializarHistorial(historial, 'ester')).toEqual([
      { type: 'user_input', content: [{ type: 'text', text: '¿Qué hago?' }] },
      { type: 'model_output', content: [{ type: 'text', text: 'Da el paso.' }] },
    ]);
  });

  it('devuelve una lista vacía para un personaje sin conversación', () => {
    const historial = crearHistorial();
    expect(obtenerHistorial(historial, 'pablo')).toEqual([]);
    expect(serializarHistorial(historial, 'pablo')).toEqual([]);
  });
});
