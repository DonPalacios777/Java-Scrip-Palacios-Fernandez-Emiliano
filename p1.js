document.getElementById("formInversion").addEventListener("submit", function(e) {
  e.preventDefault();

  let capital = parseFloat(document.getElementById("capital").value);
  let meses = parseInt(document.getElementById("meses").value);
  let interes = 0.02;

  let total = capital * Math.pow(1 + interes, meses);
  let ganancia = total - capital;

  document.getElementById("resultado").textContent =
    `Después de ${meses} meses tendrás $${total.toFixed(2)} (ganancia: $${ganancia.toFixed(2)}).`;
});
