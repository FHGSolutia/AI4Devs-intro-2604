// Obtiene las referencias a los elementos del DOM
const inputTexto = document.getElementById('textoEntrada');
const btnInvertir = document.getElementById('invertirBtn');
const btnCopiar = document.getElementById('copiarBtn');
const resultadoDiv = document.getElementById('resultado');
const mensajeDiv = document.getElementById('mensaje');

// Función para invertir la cadena
function invertirCadena(texto) {
  return texto.split('').reverse().join('');
}

// Evento al hacer clic en "Invertir"
btnInvertir.addEventListener('click', () => {
  const texto = inputTexto.value.trim();
  if (texto === '') {
    resultadoDiv.textContent = '';
    mensajeDiv.textContent = 'Por favor, introduce un texto para invertir.';
  } else {
    const textoInvertido = invertirCadena(texto);
    resultadoDiv.textContent = textoInvertido;
    mensajeDiv.textContent = '';
  }
});

// Evento al hacer clic en "Copiar"
btnCopiar.addEventListener('click', () => {
  const texto = resultadoDiv.textContent;
  if (texto) {
    navigator.clipboard.writeText(texto)
      .then(() => mensajeDiv.textContent = 'Resultado copiado al portapapeles.')
      .catch(() => mensajeDiv.textContent = 'No se pudo copiar el texto.');
  } else {
    mensajeDiv.textContent = 'Nada que copiar. Primero invierte un texto.';
  }
});
