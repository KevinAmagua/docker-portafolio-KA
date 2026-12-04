document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-contacto");
  if (!form) return;

  const nombreInput = document.getElementById("nombre");
  const correoInput = document.getElementById("correo");
  const mensajeInput = document.getElementById("mensaje");
  const estadoEnvio = document.getElementById("estado-envio");
  const btnEnviar = document.getElementById("btn-enviar");

  const setError = (input, mensaje) => {
    const errorEl = form.querySelector(`.error-msg[data-for="${input.id}"]`);
    if (mensaje) {
      input.classList.add("invalido");
      if (errorEl) errorEl.textContent = mensaje;
    } else {
      input.classList.remove("invalido");
      if (errorEl) errorEl.textContent = "";
    }
  };

  const validarCorreo = (correo) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

  [nombreInput, correoInput, mensajeInput].forEach((campo) => {
    campo.addEventListener("input", () => {
      setError(campo, "");
      estadoEnvio.textContent = "";
      estadoEnvio.className = "estado-envio";
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = nombreInput.value.trim();
    const correo = correoInput.value.trim();
    const mensaje = mensajeInput.value.trim();
    let valido = true;

    if (nombre.length < 2) {
      setError(nombreInput, "Ingresa tu nombre (al menos 2 caracteres).");
      valido = false;
    } else {
      setError(nombreInput, "");
    }

    if (!validarCorreo(correo)) {
      setError(correoInput, "Ingresa un correo electrónico válido.");
      valido = false;
    } else {
      setError(correoInput, "");
    }

    if (mensaje.length < 10) {
      setError(mensajeInput, "Escribe un mensaje de al menos 10 caracteres.");
      valido = false;
    } else {
      setError(mensajeInput, "");
    }

    if (!valido) {
      estadoEnvio.textContent = "Revisa los campos marcados antes de enviar.";
      estadoEnvio.className = "estado-envio error";
      return;
    }

    btnEnviar.disabled = true;
    btnEnviar.textContent = "Enviando...";

    setTimeout(() => {
      form.reset();
      btnEnviar.disabled = false;
      btnEnviar.textContent = "Enviar mensaje";
      estadoEnvio.textContent = `¡Gracias, ${nombre}! Tu mensaje fue enviado correctamente.`;
      estadoEnvio.className = "estado-envio exito";
    }, 700);
  });
});