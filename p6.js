function palabrasANumeros(arr) {
  const mapa = {
    "cero": 0,
    "uno": 1,
    "dos": 2,
    "tres": 3,
    "cuatro": 4,
    "cinco": 5,
    "seis": 6,
    "siete": 7,
    "ocho": 8,
    "nueve": 9
  };

  return arr.map(palabra => {
    let limpia = palabra.trim().toLowerCase();
    return (limpia in mapa) ? mapa[limpia] : -1;
  });
}

document.getElementById("formPalabras").addEventListener("submit", function(e) {
  e.preventDefault();

  let entrada = document.getElementById("entrada").value;
  let palabras = entrada.split(",");
  let resultado = palabrasANumeros(palabras);

  document.getElementById("resultado").textContent =
    `Entrada: [${palabras.map(p => p.trim()).join(", ")}]\n` +
    `Salida: [${resultado.join(", ")}]`;
});
