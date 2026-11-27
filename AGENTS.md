# AGENTS.md

## Qué es

SPA de chat con personajes bíblicos, Gemini como backend y deploy en Vercel.

## Fuentes de verdad

- `Proyecto Integrador M3.docx`: consigna oficial. El PDF de la guía es orientativo y hoy está duplicado dentro del `.docx`; no manda sobre la consigna.
- Rúbrica oficial: https://docs.google.com/spreadsheets/d/12bw-cgZ6TNJlcDAtLgHqFZEAL3OEHBlxALtX02ciNh0/edit?usp=drive_link (consultada el 27/11/2026).
- Para tecnología y versiones prevalece la documentación oficial vigente. Si la guía o la rúbrica recomiendan algo obsoleto, se descarta y se documenta el motivo.

## Requisitos que no se negocian

- Rutas `/home`, `/chat` y `/about` con History API (`pushState` + `popstate`) y render inicial según la ruta. Sin hash routing ni librería de router.
- Gemini se llama solo desde `api/functions.js`. La key va en `GEMINI_API_KEY`; `.env` fuera de git y `.env.example` sin valores. Nunca exponer secretos con `VITE_*`.
- La Function usa handler Web Standard: `export default { async fetch(request) {} }`. ESM requiere `"type": "module"`.
- `@google/genai` 3.x con Interactions API (`client.interactions.create`) en modo *stateless* (`store: false`): el historial completo viaja en cada request y `system_instruction` se reenvía en cada llamada.
- Cuatro personajes: David, Daniel, Ester y Pablo. El historial de sesión va separado por personaje para no mezclar contextos.
- Tres breakpoints (mobile, tablet, desktop), indicador “escribiendo…”, estados de loading y error, scroll automático al agregar mensajes.
- Mínimo 4 tests con Vitest; el `fetch` se mockea, sin llamadas de red reales.
- `vercel.json` con rewrite SPA a `/index.html`, con `/api` resuelto antes del catch-all.
- Entrega: repo público en GitHub, URL pública de Vercel y README con capturas y registro del uso de IA.

## Stack fijado (verificado el 27/11/2026)

| Elemento | Versión |
|---|---|
| Node local | v24.21.0 (`engines.node`: `>=22.12.0`) |
| npm | 11.6.4 |
| Vite | 8.4.0 |
| Vitest | 5.1.2 |
| `@google/genai` | 3.6.1 |
| Vercel CLI | 67.0.0 |

Vercel tiene por default 26.x y acepta 24.x; no hace falta actualizar el Node local. La doc oficial de Gemini marca `generateContent` como legacy: usar `client.interactions`.

## Comandos reales

```powershell
npm install
npm run dev     # vercel dev --local --yes
npm test        # vitest run
npm run build   # vite build
```

## Límites de contenido

- RVR1960 ® © Sociedades Bíblicas en América Latina, 1960, renovado © Sociedades Bíblicas Unidas, 1988; marca bajo licencia. No copiar versículos extensos: diálogo original en la voz del personaje.
- Ningún personaje habla “como Dios” ni da consejo espiritual definitivo. Jesús queda fuera de la galería.
- La política oficial de Google prohíbe la impersonación sin divulgación explícita con fines engañosos; la galería se presenta como simulación con IA.

## Archivos que no son contenido

- `Guía para el desarrollo del PI 3 _ Estudiantes.pdf`: guía antigua, solo referencia histórica.
- `~$oyecto Integrador M3.docx`: bloqueo temporal de Word; ignorar y no borrar.
