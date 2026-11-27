const TIPO_POR_ROL = {
  user: 'user_input',
  assistant: 'model_output',
};

function garantizarHistorial(historial, personaje) {
  if (!historial[personaje]) {
    historial[personaje] = [];
  }
  return historial[personaje];
}

export function crearHistorial() {
  return {};
}

export function agregarMensaje(historial, personaje, rol, texto) {
  const mensaje = {
    rol,
    texto,
    fecha: new Date().toISOString(),
  };
  garantizarHistorial(historial, personaje).push(mensaje);
  return mensaje;
}

export function obtenerHistorial(historial, personaje) {
  return garantizarHistorial(historial, personaje);
}

export function serializarHistorial(historial, personaje) {
  return obtenerHistorial(historial, personaje).map((mensaje) => {
    const tipo = TIPO_POR_ROL[mensaje.rol];
    if (!tipo) {
      throw new Error(`Rol desconocido en el historial: ${mensaje.rol}`);
    }
    return {
      type: tipo,
      content: [{ type: 'text', text: mensaje.texto }],
    };
  });
}
