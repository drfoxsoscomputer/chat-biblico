import './styles.css';
import { enviarMensaje } from './api-client.js';
import { OBTENER_PERSONAJES, obtenerPersonaje } from './characters.js';
import {
  agregarMensaje,
  crearHistorial,
  obtenerHistorial,
  serializarHistorial,
} from './history.js';
import { parsearError } from './parse.js';
import { normalizarRuta } from './router.js';

const app = document.querySelector('#app');
const personajes = OBTENER_PERSONAJES();
const historial = crearHistorial();

let personajeActivo = null;
let rutaActual = normalizarRuta(window.location.pathname);
let enviando = false;

function crearElemento(etiqueta, clases = [], texto = '') {
  const elemento = document.createElement(etiqueta);
  if (clases.length) {
    elemento.className = clases.join(' ');
  }
  if (texto) {
    elemento.textContent = texto;
  }
  return elemento;
}

function crearBoton(texto, ruta, clases = ['boton']) {
  const boton = crearElemento('button', clases, texto);
  boton.type = 'button';
  boton.dataset.ruta = ruta;
  return boton;
}

function autoScroll(contenedor) {
  contenedor.scrollTop = contenedor.scrollHeight;
}

function navegar(ruta) {
  const destino = normalizarRuta(ruta);
  if (destino !== window.location.pathname) {
    window.history.pushState({}, '', destino);
  }
  rutaActual = destino;
  render();
}

window.addEventListener('popstate', () => {
  rutaActual = normalizarRuta(window.location.pathname);
  render();
});

document.addEventListener('click', (evento) => {
  const botonRuta = evento.target.closest('[data-ruta]');
  if (botonRuta) {
    evento.preventDefault();
    navegar(botonRuta.dataset.ruta);
    return;
  }

  const seleccion = evento.target.closest('[data-personaje]');
  if (seleccion) {
    personajeActivo = obtenerPersonaje(seleccion.dataset.personaje);
    navegar('/chat');
  }
});

function crearEncabezado() {
  const cabecera = crearElemento('header', ['cabecera']);
  const marca = crearElemento('a', ['marca'], 'Personajes bíblicos');
  marca.href = '/home';
  marca.dataset.ruta = '/home';

  const navegacion = crearElemento('nav', ['navegacion']);
  navegacion.append(
    crearBoton('Inicio', '/home', ['enlace']),
    crearBoton('Chat', '/chat', ['enlace']),
    crearBoton('Acerca de', '/about', ['enlace']),
  );

  cabecera.append(marca, navegacion);
  return cabecera;
}

function crearTarjeta(personaje, compacta = false) {
  const tarjeta = crearElemento('article', compacta ? ['tarjeta', 'compacta'] : ['tarjeta']);
  tarjeta.style.setProperty('--color-personaje', personaje.color);
  tarjeta.append(
    crearElemento('h2', [], personaje.nombre),
    crearElemento('p', ['etiqueta'], personaje.titulo),
    crearElemento('p', [], personaje.descripcion),
  );

  const boton = crearElemento(
    'button',
    ['boton'],
    compacta ? `Elegir ${personaje.nombre}` : `Chatear con ${personaje.nombre}`,
  );
  boton.type = 'button';
  boton.dataset.personaje = personaje.id;
  tarjeta.append(boton);
  return tarjeta;
}

function crearHome() {
  const seccion = crearElemento('section', ['home']);
  seccion.append(
    crearElemento('h1', [], 'Chatea con tu personaje favorito'),
    crearElemento(
      'p',
      ['intro'],
      'Elija una voz, haga una pregunta y siga la conversación. Cada personaje tiene su propia forma de responder.',
    ),
  );

  const galeria = crearElemento('div', ['galeria']);
  for (const personaje of personajes) {
    galeria.append(crearTarjeta(personaje));
  }
  seccion.append(galeria);
  return seccion;
}

function crearMensaje(mensaje) {
  const esUsuario = mensaje.rol === 'user';
  const contenedor = crearElemento('div', ['mensaje', esUsuario ? 'usuario' : 'personaje']);
  contenedor.append(
    crearElemento('strong', [], esUsuario ? 'Usted' : (personajeActivo?.nombre ?? 'Personaje')),
    crearElemento('p', [], mensaje.texto),
  );
  return contenedor;
}

function crearSelector() {
  const seccion = crearElemento('section', ['chat']);
  seccion.append(
    crearElemento('h1', [], 'Elija con quién conversar'),
    crearElemento('p', ['intro'], 'Cada personaje mantiene su propio historial durante la sesión.'),
  );
  const galeria = crearElemento('div', ['galeria']);
  for (const personaje of personajes) {
    galeria.append(crearTarjeta(personaje, true));
  }
  seccion.append(galeria);
  return seccion;
}

function crearChat() {
  if (!personajeActivo) {
    return crearSelector();
  }

  const seccion = crearElemento('section', ['chat']);
  const cabecera = crearElemento('div', ['chat-cabecera']);
  cabecera.append(
    crearElemento('h1', [], `Chat con ${personajeActivo.nombre}`),
    crearBoton('Cambiar personaje', '/home', ['boton-secundario']),
  );

  const lista = crearElemento('div', ['mensajes']);
  lista.id = 'mensajes';
  lista.setAttribute('aria-live', 'polite');
  for (const mensaje of obtenerHistorial(historial, personajeActivo.id)) {
    lista.append(crearMensaje(mensaje));
  }

  const escribiendo = crearElemento(
    'p',
    ['escribiendo', 'oculto'],
    `${personajeActivo.nombre} está escribiendo…`,
  );
  const error = crearElemento('p', ['error', 'oculto']);
  error.id = 'error-chat';
  error.setAttribute('role', 'alert');

  const formulario = crearElemento('form', ['formulario']);
  const entrada = crearElemento('textarea', ['entrada']);
  entrada.name = 'mensaje';
  entrada.placeholder = 'Escriba su mensaje…';
  entrada.rows = 2;
  entrada.required = true;

  const enviar = crearElemento('button', ['boton'], 'Enviar');
  enviar.type = 'submit';
  formulario.append(entrada, enviar);

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    if (enviando) {
      return;
    }

    const texto = entrada.value.trim();
    if (!texto) {
      return;
    }

    const id = personajeActivo.id;
    agregarMensaje(historial, id, 'user', texto);
    lista.append(crearMensaje({ rol: 'user', texto }));
    entrada.value = '';
    autoScroll(lista);

    escribiendo.classList.remove('oculto');
    error.classList.add('oculto');
    enviando = true;
    enviar.disabled = true;

    try {
      const pasos = serializarHistorial(historial, id);
      const respuesta = await enviarMensaje(id, pasos);
      agregarMensaje(historial, id, 'assistant', respuesta);
      lista.append(crearMensaje({ rol: 'assistant', texto: respuesta }));
      autoScroll(lista);
    } catch (fallo) {
      error.textContent = parsearError(fallo);
      error.classList.remove('oculto');
    } finally {
      escribiendo.classList.add('oculto');
      enviando = false;
      enviar.disabled = false;
      entrada.focus();
    }
  });

  seccion.append(cabecera, lista, escribiendo, error, formulario);
  requestAnimationFrame(() => autoScroll(lista));
  return seccion;
}

function crearAbout() {
  const seccion = crearElemento('section', ['about']);
  seccion.append(
    crearElemento('h1', [], 'Acerca de este proyecto'),
    crearElemento(
      'p',
      [],
      'Una SPA con History API que conversa con cuatro personajes bíblicos mediante Gemini. La API key vive solo en la Function de Vercel.',
    ),
    crearElemento(
      'p',
      [],
      'Las respuestas son una simulación generada por IA, no palabras canónicas ni consejo espiritual. El historial se mantiene en memoria durante la sesión y se envía completo en cada request.',
    ),
  );
  return seccion;
}

function render() {
  app.replaceChildren();
  app.append(crearEncabezado());

  const contenido = crearElemento('main', ['contenido']);
  if (rutaActual === '/home') {
    contenido.append(crearHome());
  } else if (rutaActual === '/chat') {
    contenido.append(crearChat());
  } else {
    contenido.append(crearAbout());
  }
  app.append(contenido);
}

if (window.location.pathname !== rutaActual) {
  window.history.replaceState({}, '', rutaActual);
}
render();
