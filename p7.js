document.getElementById("formHoras").addEventListener("submit", function(e) {
  e.preventDefault();

  let horas = parseFloat(document.getElementById("horas").value);
  let pagoHora = parseFloat(document.getElementById("pagoHora").value);

  let pagoTotal = 0;
  let horasExtras = 0;
  let pagoExtras = 0;

  if (horas <= 40) {
    pagoTotal = horas * pagoHora;
  } else {
    let horasNormales = 40;
    horasExtras = horas - 40;

    if (horasExtras <= 8) {
      pagoExtras = horasExtras * (pagoHora * 2);
    } else {
      pagoExtras = (8 * pagoHora * 2) + ((horasExtras - 8) * (pagoHora * 3));
    }

    pagoTotal = (horasNormales * pagoHora) + pagoExtras;
  }

  document.getElementById("resultado").textContent =
    `Pago total: $${pagoTotal.toFixed(2)}\n` +
    `Pago por horas extras: $${pagoExtras.toFixed(2)}`;
});
