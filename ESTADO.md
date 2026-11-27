# ESTADO — Proyecto Integrador M3

> Una página que cualquier sesión futura lee primero. Si esto no está actualizado, es un bug mio, no del usuario.

## Qué es

SPA responsive de chat con cuatro personajes bíblicos (David, Daniel, Ester y Pablo), Gemini detrás de una Function de Vercel y deploy público.

## Cómo correr

```powershell
npm install
npm run dev     # vercel dev --local --yes
npm test        # vitest run
npm run build   # vite build
```

## Estructura

- `AGENTS.md`: fuentes de verdad, requisitos evaluados, stack fijado y límites de contenido.
- `Proyecto Integrador M3.docx`: consigna oficial.
- `api/functions.js`: única llamada a Gemini; handler Web Standard.
- `src/`: router History API, vistas, datos de personajes e historial por personaje.
- `tests/`: pruebas con Vitest y `fetch` mockeado.
- `vercel.json`: rewrite SPA y ruta `/api`.

## Estado actual

Scaffold funcionando y commiteado en cuatro unidades (`bd581c9`, `309aa52`, `984f306`, `4f5d595`). 5 suites y 13 tests en verde, `npm run build` exitoso, router verificado en navegador con back/forward, capturas generadas y README completo. Cadenas de interfaz y prompts corregidas a español neutro. CodeGraph inicializado en `.codegraph/`. Repo público `drfoxsoscomputer/chat-biblico` con branch por defecto `main`; código pusheado en ese branch. La Function responde 405/500/400 correctamente sin key; falta probar una respuesta real con `GEMINI_API_KEY`.

## Pendientes / ToDo

- [ ] Hacer login en Vercel y cargar `GEMINI_API_KEY` como Secret.
- [ ] Hacer deploy en Vercel y registrar la URL pública en el README.
- [ ] Probar una conversación real con `GEMINI_API_KEY`.
- [ ] Completar el registro de entrega con capturas y evidencia de tests.

## Decisiones recientes

- 27/11/2026: documentación oficial vigente prevalece sobre guía/rúbrica en tecnología y versiones; se conservan los criterios evaluados.
- 27/11/2026: Node 24.x local, sin actualizar a 26; `engines.node` `>=22.12.0`.
- 27/11/2026: galería de cuatro personajes — David, Daniel, Ester y Pablo. Mateo se descarta por solapamiento; Jesús queda fuera.
- 27/11/2026: Gemini en modo stateless con historial completo, para cumplir la rúbrica sin estado en servidor.
- 27/11/2026: los artefactos de interfaz, prompts y documentación usan español neutro, sin voseo ni modismos regionales.
- 27/11/2026: el repo de GitHub se llama `chat-biblico`, sin referencias al proyecto integrador.

## Tests / verificación

`npm test` debe pasar con al menos 4 pruebas y sin red. `npm run build` debe terminar sin errores. `npm run dev` debe servir `/home`, `/chat` y `/about` con back/forward funcional. Registro detallado de comandos y salidas: `EVIDENCIA.md`.
