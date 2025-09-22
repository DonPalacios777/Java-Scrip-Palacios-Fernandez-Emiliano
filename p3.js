document.getElementById("formDescuento").addEventListener("submit", function(e) {
  e.preventDefault();

  let compra = parseFloat(document.getElementById("compra").value);
  let descuento = compra * 0.15;
  let total = compra - descuento;

  document.getElementById("resultado").textContent =
    `Descuento: $${descuento.toFixed(2)}  Total a pagar: $${total.toFixed(2)}`;
});
