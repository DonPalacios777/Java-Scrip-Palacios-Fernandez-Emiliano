document.getElementById("formVentas").addEventListener("submit", function(e) {
  e.preventDefault();

  let sueldo = parseFloat(document.getElementById("sueldo").value);
  let v1 = parseFloat(document.getElementById("venta1").value);
  let v2 = parseFloat(document.getElementById("venta2").value);
  let v3 = parseFloat(document.getElementById("venta3").value);

  let comisiones = 0.10 * (v1 + v2 + v3);
  let total = sueldo + comisiones;

  document.getElementById("resultado").textContent =
    `Comisiones: $${comisiones.toFixed(2)} | Total del mes: $${total.toFixed(2)}`;
});
