# EVIDENCIA — Proyecto Integrador M3

Registro de verificaciones ejecutadas el 27/11/2026. La salida de terminal se pierde; este archivo no.

## Rojo válido antes del código

- `npm test` con las primeras 4 suites: 4 failed, 0 tests. Causa: `Cannot find module '../src/history.js'`, `'../src/parse.js'`, `'../src/router.js'` y `'../src/characters.js'`. No fue error de sintaxis ni de dependencias.
- Después de implementar esos módulos: 4 passed, 11 passed.
- Nueva suite `tests/api-client.test.js`: 1 failed por `Cannot find module '../src/api-client.js'`; después de implementarlo, 5 passed, 13 passed.

## Tests finales

Comando: `npm test`

Salida: `Test Files 5 passed (5)`, `Tests 13 passed (13)`, `Exit code 0`.

## Build

Comando: `npm run build`

Salida: `vite v8.4.0`, `✓ 10 modules transformed`, `dist/index.html 0.77 kB`, `dist/assets/index-DLdayokY.css 2.92 kB`, `dist/assets/index-Bs94zD3N.js 7.99 kB`, `✓ built in 1.21s`, `Exit code 0`.

## Function de Vercel

Comando: `node -e "import('./api/functions.js').then(async (m) => {...})"` con un `Request` GET y otro POST sin key.

Salida: `GET 405 {"error":"Método no permitido"}` y `POST 500 {"error":"Falta la configuración de la API key"}`. El handler Web Standard carga y valida sin red.

## Navegador

Servidor: `npx vite preview --host 127.0.0.1 --port 4173`, detenido al terminar.

- `/home` renderizó la galería de 4 tarjetas.
- Clic en “Acerca de” → `/about`; back → `/chat`.
- Clic en “Chat” → selector; clic en “Elegir David” → vista de conversación. History API verificada.
- Capturas: `docs/capturas/home-mobile.png`, `home-tablet.png`, `home-desktop.png`, `chat-desktop.png`.
- Se detectó un 404 de `/favicon.ico` en consola y se corrigió con un icono inline en `index.html`. El servidor se detuvo antes de volver a medir la consola, así que esa corrección queda marcada como no reverificada.

## Dependencias

- `npm install`: `added 86 packages`, `audited 87 packages`.
- `npm audit --omit=dev`: `found 0 vulnerabilities`.
- `npm audit` completo reportó 38 vulnerabilidades en dependencias de desarrollo. No se aplicó `npm audit fix --force` porque introduce cambios con ruptura.

## Conexión Git con Vercel

Comando: `npx vercel project inspect chat-biblico`. Salida relevante: `Git Repository  drfoxsoscomputer/chat-biblico (GitHub)` y `Production Branch  main`. El usuario realizó la conexión desde el dashboard de Vercel; antes del primer deploy la CLI había fallado con `Failed to connect drfoxsoscomputer/chat-biblico to project`.

## Push final de la corrección

Comando: `git push`. Salida: `ce28d7a..0411428  main -> main`. Verificación: `git status --short` sin salida; `git ls-remote --heads origin` → `refs/heads/main` en `0411428e4491b0d0f82d2e7e9d82a0015d907532`, igual que `git log --oneline -1`.

## Prueba real y corrección del modelo

Comando: `npx vercel env ls`. Salida: `GEMINI_API_KEY`, tipo `Secret`, entorno `Production`, valor `Hidden`.

Primera prueba real: POST a `/api/functions` con `personaje: "david"` e historial `user_input`. Resultado HTTP 502 con error genérico. El log de runtime (`npx vercel logs --deployment dpl_5VRb6JPdK8TqtN5QtLd7u17xyFwy --since 10m`) mostró: `DETALLE_GEMINI 503 gemini-4-hydrogen is currently experiencing high demand`.

Corrección: modelo por defecto cambiado a `gemini-3.6-flash` en `api/functions.js` y `.env.example`; se retiró el log temporal y se corrigió «Intentá» por «Intente» en `src/parse.js`. `npm test` → 5 suites, 13 pruebas en verde.

Comando: `npx vercel --prod --yes` → deploy `dpl_6XEhaYYFQEZ1ZPmAsUr3Utgit68f`, alias https://chat-biblico-six.vercel.app.

Segunda prueba real: el mismo POST devolvió HTTP 200 con `{"respuesta":"Hola. Soy David, un pastor de ovejas que con el tiempo llegó a ser rey..."}`. La clave no aparece en el repositorio, en el bundle ni en la salida; solo existe como Secret en Vercel.

Fuente oficial consultada: https://ai.google.dev/gemini-api/docs/interactions (modelos soportados y estado GA de Interactions API).

## Deploy en Vercel

Comando ejecutado por el usuario: `npx vercel` en el directorio del proyecto.

Salida relevante: proyecto `drfoxs-projects/chat-biblico` creado; GitHub connection falló (`Failed to connect drfoxsoscomputer/chat-biblico to project`); deploy enviado a producción porque era el primero; URLs `https://chat-biblico-7j6gqtsus-drfoxs-projects.vercel.app` y `https://chat-biblico-six.vercel.app`.

Verificación posterior: `webfetch` a `/home` devolvió `Chat con personajes bíblicos` (rewrite SPA funciona); `webfetch` a `/api/functions` devolvió HTTP 405 (handler Web Standard responde). Sin `GEMINI_API_KEY` todavía, el chat no puede responder.

## Repo público y push

Comando: `gh repo create drfoxsoscomputer/proyecto-intgrador-m3 --public --source=. --remote=origin`

Salida inicial: `https://github.com/drfoxsoscomputer/proyecto-intgrador-m3`. El branch local era `master` porque `git config --get init.defaultBranch` devuelve `master`; se corrigió con `git branch -m main`.

Comando: `gh repo rename chat-biblico --yes`

Salida: sin errores. Verificación: `gh repo view --json nameWithOwner,url,visibility` → `drfoxsoscomputer/chat-biblico`, `PUBLIC`; `git remote -v` → `origin` apunta a `https://github.com/drfoxsoscomputer/chat-biblico.git`. GitHub actualizó la URL del remote automáticamente.

Comando: `git push -u origin main`

Salida: `branch 'main' set up to track 'origin/main'` y `* [new branch] main -> main`. Verificación posterior: `git branch --show-current` → `main`; `git ls-remote --heads origin` → `refs/heads/main`; `gh repo view --json defaultBranchRef,url,visibility` → `main`, `PUBLIC`.

## Corrección de idioma

- Se detectó voseo en cadenas visibles y en los `system_instruction` de `src/characters.js`; se reemplazó por español neutro en `src/characters.js`, `src/main.js`, `src/parse.js` y `README.md`.
- Búsqueda de control: patrón de voseo en `*.{js,md,html}` → solo un falso positivo (`AGENTS.md`, línea “Archivos que no son contenido”).
- Después del cambio: `npm test` → `Test Files 5 passed (5)`, `Tests 13 passed (13)`.
- Después del cambio: `npm run build` → `✓ 10 modules transformed`, `dist/assets/index-JiBSiBcz.js 7.96 kB`, `✓ built in 103ms`, `Exit code 0`.

## Cierre

- Verificación final repetida: `npm test` → `Test Files 5 passed (5)`, `Tests 13 passed (13)`.
- `git log --oneline -3`: `984f306 docs: documentar consigna, stack, capturas y evidencia`, `309aa52 feat: implementar SPA con router y chat de personajes`, `bd581c9 config: fijar dependencias y configuración de Vercel`.
- `git status --short` sin salida: árbol limpio.
- `gentle-ai codegraph init --cwd D:\laragon\www\proyecto-intgrador-m3` → `CodeGraph initialized`.

## Fuente de las decisiones tecnológicas

Versiones verificadas con `npm view` el 27/11/2026: Vite 8.4.0, Vitest 5.1.2, `@google/genai` 3.6.1, Vercel CLI 67.0.0. Documentación oficial consultada: `ai.google.dev/gemini-api/docs/interactions`, `ai.google.dev/gemini-api/docs/system-instructions`, `vercel.com/docs/routing/rewrites` y `vercel.com/pricing`.
