/* ==========================================================================
   KAZOOM — catálogo de modelos
   ========================================================================== */
(function () {
  "use strict";

  var grade = document.querySelector("[data-grade-catalogo]");

  if (grade && window.MODELOS && window.cardModelo) {
    grade.innerHTML = MODELOS.map(function (m, i) {
      return cardModelo(m, { atraso: i });
    }).join("");
    if (window.carregarFotos) carregarFotos(grade);
  }

  var contadores = document.querySelectorAll("[data-contador-modelos]");
  if (contadores.length && window.MODELOS) {
    Array.prototype.forEach.call(contadores, function (el) {
      el.textContent = String(MODELOS.length).padStart(2, "0");
    });
  }
})();
