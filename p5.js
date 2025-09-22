document.getElementById("formEdad").addEventListener("submit", function(e) {
  e.preventDefault();

  let anioNacimiento = parseInt(document.getElementById("anio").value);
  let anioActual = new Date().getFullYear();

  if (anioNacimiento > anioActual) {
    document.getElementById("resultado").textContent =
      "El año de nacimiento no puede ser mayor al año actual.";
  } else {
    let edad = anioActual - anioNacimiento;
    document.getElementById("resultado").textContent =
      `Tu edad es: ${edad} años.`;
  }
});
