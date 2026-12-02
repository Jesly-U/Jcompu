
// Obtener la fecha y hora actual
function actualizarFechaHora() {

  const ahora = new Date();
  const hora = ahora.getHours();

  // Mostrar saludo dependiendo de la hora
  let saludo;

  if (hora >= 6 && hora < 12) {
    saludo = "¡Buenos días! Bienvenido a JCOMPU";
  } 
  else if (hora >= 12 && hora < 19) {
    saludo = "¡Buenas tardes! Bienvenido a JCOMPU";
  } 
  else {
    saludo = "¡Buenas noches! Bienvenido a JCOMPU";
  }

  // Mostrar el saludo
  document.getElementById("saludo").textContent = saludo;

  // Mostrar la fecha
  document.getElementById("fecha").textContent =
    "Fecha: " + ahora.toLocaleDateString("es-EC");

}

// Ejecutar la función
actualizarFechaHora();


