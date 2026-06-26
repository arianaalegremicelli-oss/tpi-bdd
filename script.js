const SERVER_URL = 'http://localhost:3000';

function emitirVoto(opcion) {
  // Petición POST al servidor real
  fetch(`${SERVER_URL}/votar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ opcion: opcion })
  })
  .then(res => res.json())
  .then(() => {
    // Al registrar exitosamente, pedimos los resultados actualizados
    obtenerYMostrarResultados();
  })
  .catch(err => console.error("Error al votar:", err));
}

function mostrarLogCrudo(registroCrudo) {
  const divLog = document.getElementById('log');
  // Mostramos el JSON formateado (ahora viene del servidor MySQL)
  divLog.innerHTML = `<pre style="margin:0; font-size:14px;">${JSON.stringify(registroCrudo, null, 2)}</pre>`;
}

function mostrarResultados(conteos) {
  const div = document.getElementById('resultados');
  div.innerHTML = `
    Opción A: ${conteos["Opción A"] || 0} votos <br>
    Opción B: ${conteos["Opción B"] || 0} votos
  `;
}

function obtenerYMostrarResultados() {
  fetch(`${SERVER_URL}/resultados`)
  .then(res => res.json())
  .then(data => {
    // El servidor devuelve el log crudo y los conteos ya procesados
    mostrarResultados(data.conteos);
    mostrarLogCrudo(data.logCrudo);
  })
  .catch(err => {
    console.error("Error obteniendo resultados:", err);
    document.getElementById('resultados').innerHTML = "No se pudo conectar al servidor MySQL.";
  });
}

// Inicializa resultados al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  obtenerYMostrarResultados();
});
