// p10.js
// Sanitiza una cadena HTML eliminando cualquier <script ...>...</script>
// Usa la regex: /<script\b[^>]*>[\s\S]*?<\/script>/gi

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("inputHtml");
  const output = document.getElementById("outputHtml");
  const preview = document.getElementById("preview");
  const btnSanitize = document.getElementById("btnSanitize");
  const btnClear = document.getElementById("btnClear");

  // La expresión regular:
  // <script\b     -> etiqueta <script con palabra límite para evitar coincidencias parciales
  // [^>]*>        -> posibles atributos hasta el cierre '>'
  // [\s\S]*?      -> cualquier contenido (incluye saltos de línea), no codicioso
  // <\/script>    -> cierre de script
  // flags: gi      -> global (todas las coincidencias) e insensible a mayúsculas
  const scriptRegex = /<script\b[^>]*>[\s\S]*?<\/script>/gi;

  function sanitize(html) {
    if (!html) return "";
    // 1) Eliminar todos los bloques <script>...</script>
    let cleaned = html.replace(scriptRegex, "");
    // Opcional: también podemos eliminar etiquetas <script/> autoconclusivas (por si acaso)
    cleaned = cleaned.replace(/<script\b[^>]*\/>/gi, "");
    return cleaned;
  }

  function updatePreview(html) {
    // Usamos iframe.srcdoc con sandbox para mantener la vista segura.
    // Nota: iframe sandbox evita la ejecución de funciones peligrosas en muchos navegadores,
    // y además hemos eliminado las etiquetas <script> por regex.
    preview.srcdoc = html;
  }

  btnSanitize.addEventListener("click", () => {
    const raw = input.value;
    const cleaned = sanitize(raw);
    output.value = cleaned;
    updatePreview(cleaned);
  });

  btnClear.addEventListener("click", () => {
    input.value = "";
    output.value = "";
    updatePreview("");
  });

  // Atajo: al soltar Ctrl+Enter dentro del input ejecuta sanitizar
  input.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.key === "Enter") {
      btnSanitize.click();
    }
  });
});
