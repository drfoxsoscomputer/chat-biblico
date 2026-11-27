import { GoogleGenAI } from '@google/genai';
import { obtenerPersonaje } from '../src/characters.js';
import { parsearError, parsearRespuesta } from '../src/parse.js';

const MODELO = process.env.GEMINI_MODEL || 'gemini-4-hydrogen';

function responder(datos, estado = 200) {
  return new Response(JSON.stringify(datos), {
    status: estado,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export default {
  async fetch(request) {
    if (request.method !== 'POST') {
      return responder({ error: 'Método no permitido' }, 405);
    }

    try {
      const { personaje, historial } = await request.json();
      const definicion = obtenerPersonaje(personaje);

      if (!definicion || !Array.isArray(historial)) {
        return responder({ error: 'Solicitud inválida' }, 400);
      }
      if (!process.env.GEMINI_API_KEY) {
        return responder({ error: 'Falta la configuración de la API key' }, 500);
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const interaction = await ai.interactions.create({
        model: MODELO,
        store: false,
        system_instruction: definicion.systemInstruction,
        input: historial,
      });

      return responder({ respuesta: parsearRespuesta(interaction) });
    } catch (error) {
      return responder({ error: parsearError(error) }, 502);
    }
  },
};
