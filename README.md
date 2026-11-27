# Chat con personajes bíblicos

SPA responsive que permite conversar con cuatro personajes bíblicos mediante Gemini. El historial se mantiene en memoria durante la sesión y se envía completo en cada request.

**Deploy público:** https://chat-biblico-six.vercel.app

## Requisitos

- Node.js 22.12 o superior (se verificó con v24.21.0).
- npm 11 o superior.
- Una API key de Google AI Studio: https://aistudio.google.com/apikey.

## Instalación y ejecución local

```powershell
npm install
npm run dev
```

La clave se configura en Vercel como variable de entorno `GEMINI_API_KEY` de tipo Secret; no hace falta archivo local ni versionarla. Para probar el chat en local se puede crear un `.env` a partir de `.env.example` (está ignorado por git). `GEMINI_MODEL` es opcional; por defecto usa `gemini-3.6-flash`.

El script ejecuta `vercel dev --local --yes`, que levanta la SPA y la Function en `http://localhost:3000`. Para correr sin key se puede abrir la interfaz, pero el chat devolverá un error de configuración al enviar mensajes.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Levanta `vercel dev` sin ligar el proyecto a una cuenta. |
| `npm run build` | Genera el bundle de producción en `dist/`. |
| `npm test` | Ejecuta 13 pruebas con Vitest; no hacen llamadas de red. |
| `npm run test:watch` | Ejecuta Vitest en modo watch. |

## Rutas

- `/home`: galería de personajes con descripción y botón para chatear.
- `/chat`: selector de personaje o conversación activa.
- `/about`: información del proyecto y límites de las respuestas.

El routing usa History API (`pushState` + `popstate`); el back y el forward del navegador funcionan. `vercel.json` reescribe las rutas profundas a `/index.html` sin interceptar `/api`.

## Personajes

David, Daniel, Ester y Pablo. Cada uno tiene un `system_instruction` propio y su historial separado dentro de la sesión. La galería de tres o más personajes cubre el extra credit de la consigna.

## Seguridad

- La API key solo se lee en `api/functions.js`, dentro de la Function de Vercel.
- `.env` está ignorado por git; `.env.example` no contiene valores.
- Ninguna variable `VITE_*` expone secretos al bundle del cliente.
- Las respuestas se presentan como simulación con IA, no como palabras canónicas ni consejo espiritual.

## Capturas

| Vista | Captura |
|---|---|
| Inicio en mobile | [`docs/capturas/home-mobile.png`](docs/capturas/home-mobile.png) |
| Inicio en tablet | [`docs/capturas/home-tablet.png`](docs/capturas/home-tablet.png) |
| Inicio en desktop | [`docs/capturas/home-desktop.png`](docs/capturas/home-desktop.png) |
| Chat en desktop | [`docs/capturas/chat-desktop.png`](docs/capturas/chat-desktop.png) |

## Registro del uso de IA

- **Durante el desarrollo:** se usó un agente de IA (OpenCode) para analizar la consigna, verificar documentación oficial, redactar `AGENTS.md` y generar parte del código y de esta documentación. Todo fue revisado con comandos locales (`npm test`, `npm run build` y navegación real en navegador).
- **En la aplicación:** Gemini responde en carácter mediante la Interactions API de `@google/genai`, con `store: false` y el historial completo en cada request. El modelo se configura en `GEMINI_MODEL`.
- **Límites:** no se reproducen versículos extensos de la Reina-Valera 1960, que es una traducción bajo licencia, y ningún personaje habla como Dios ni emite consejo espiritual definitivo.

## Deploy

Pendiente. El entregable final debe incluir la URL pública de Vercel y el repositorio público en GitHub.

## Fuentes oficiales

- Consigna: `Proyecto Integrador M3.docx`.
- Rúbrica: https://docs.google.com/spreadsheets/d/12bw-cgZ6TNJlcDAtLgHqFZEAL3OEHBlxALtX02ciNh0/edit?usp=drive_link
- Gemini Interactions API: https://ai.google.dev/gemini-api/docs/interactions
- Vercel Functions: https://vercel.com/docs/functions/runtimes/node-js
- Vercel rewrites: https://vercel.com/docs/routing/rewrites
