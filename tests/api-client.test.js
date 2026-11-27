import { afterEach, describe, expect, it, vi } from 'vitest';
import { enviarMensaje } from '../src/api-client.js';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('cliente de la API', () => {
  it('envía el personaje y el historial completo, y devuelve la respuesta', async () => {
    const historial = [
      { type: 'user_input', content: [{ type: 'text', text: 'Hola' }] },
    ];
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ respuesta: 'Hola, soy David.' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const respuesta = await enviarMensaje('david', historial);

    expect(respuesta).toBe('Hola, soy David.');
    const [url, opciones] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/functions');
    expect(opciones.method).toBe('POST');
    expect(JSON.parse(opciones.body)).toEqual({ personaje: 'david', historial });
  });

  it('lanza un error legible cuando el servidor responde mal', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 500, text: async () => 'falló' }),
    );

    await expect(enviarMensaje('pablo', [])).rejects.toThrow('No se pudo');
  });
});
