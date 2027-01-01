// Aviso cuando la página se abre desde el disco (file://) y el navegador bloquea el programa.
// Es un script clásico, no un módulo: tiene que funcionar justo cuando app.js no puede cargarse.
"use strict";
(function () {
  const OFICIAL = "https://jlcmes.github.io/MoodleAnonymizer/";
  const ORDEN = "<code>python3 src/abrir_web.py</code>";
  const OPCION = "<code>--allow-file-access-from-files</code>";
  const TEXTOS = {
    es: [
      "⚠️ <b>La web no puede funcionar abierta directamente desde el disco:</b> el navegador bloquea parte del programa.",
      `<b>Recomendado:</b> desde la carpeta del programa, ejecuta ${ORDEN} (en Windows, <code>py</code> en lugar de <code>python3</code>). También sirve otro servidor web local.`,
      `<b>Poco recomendable:</b> abrir Chrome, cerrado del todo antes, con la opción ${OPCION}. Reduce la protección del navegador: las páginas guardadas en tu ordenador podrán leer otros archivos.`,
      "O usa la web oficial, con la última versión publicada: ",
    ],
    va: [
      "⚠️ <b>La web no pot funcionar oberta directament des del disc:</b> el navegador bloqueja part del programa.",
      `<b>Recomanat:</b> des de la carpeta del programa, executa ${ORDEN} (en Windows, <code>py</code> en lloc de <code>python3</code>). També val un altre servidor web local.`,
      `<b>Poc recomanable:</b> obrir Chrome, tancat del tot abans, amb l'opció ${OPCION}. Reduïx la protecció del navegador: les pàgines guardades en el teu ordinador podran llegir altres arxius.`,
      "O usa la web oficial, amb l'última versió publicada: ",
    ],
    en: [
      "⚠️ <b>The web version cannot work when opened straight from disk:</b> the browser blocks part of the program.",
      `<b>Recommended:</b> from the program folder, run ${ORDEN} (on Windows, <code>py</code> instead of <code>python3</code>). Any other local web server also works.`,
      `<b>Not recommended:</b> start Chrome, fully closed beforehand, with the ${OPCION} option. It weakens the browser's protection: pages saved on your computer will be able to read other files.`,
      "Or use the official website, with the latest published version: ",
    ],
  };
  // La misma elección de idioma que idioma.js (que tampoco se carga en este caso)
  function elegir() {
    const url = new URLSearchParams(location.search).get("lang");
    if (TEXTOS[url]) return url;
    const nav = navigator.language || "es";
    return /^ca\b/i.test(nav) ? "va" : /^(es|gl|eu)\b/i.test(nav) ? "es" : "en";
  }
  window.addEventListener("load", () => {
    // app.js escribe la versión al arrancar: si está, la página funciona y no hay que avisar
    if (location.protocol !== "file:" || document.getElementById("version").textContent) return;
    const [titulo, recomendado, noRecomendado, oficial] = TEXTOS[elegir()];
    const aviso = document.createElement("div");
    aviso.id = "aviso-local";
    aviso.className = "aviso";
    aviso.setAttribute("role", "alert");
    aviso.innerHTML = `<p>${titulo}</p><ul><li>${recomendado}</li><li>${noRecomendado}</li></ul>`
      + `<p>${oficial}<a href="${OFICIAL}">${OFICIAL}</a></p>`;
    document.querySelector("main").prepend(aviso);
  });
})();
