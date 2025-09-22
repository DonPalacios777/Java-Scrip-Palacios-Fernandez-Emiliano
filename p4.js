document.getElementById("formCalificacion").addEventListener("submit", function(e) {
  e.preventDefault();

  let p1 = parseFloat(document.getElementById("parcial1").value);
  let p2 = parseFloat(document.getElementById("parcial2").value);
  let p3 = parseFloat(document.getElementById("parcial3").value);
  let examen = parseFloat(document.getElementById("examen").value);
  let trabajo = parseFloat(document.getElementById("trabajo").value);

  let promedioParciales = (p1 + p2 + p3) / 3;
  let calFinal = (promedioParciales * 0.55) + (examen * 0.30) + (trabajo * 0.15);

  document.getElementById("resultado").textContent =
    `Tu calificación final es: ${calFinal.toFixed(2)}`;
});
