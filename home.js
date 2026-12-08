/* ==========================================================================
   KAZOOM — home: modelos e comparativo
   ========================================================================== */
(function () {
  "use strict";

  var grade = document.querySelector("[data-grade-modelos]");
  if (grade && window.MODELOS && window.cardModelo) {
    grade.innerHTML = MODELOS.map(function (m, i) {
      return cardModelo(m, { atraso: i });
    }).join("");
    if (window.carregarFotos) carregarFotos(grade);
  }

  var alvoComparar = document.querySelector("[data-comparativo]");
  if (alvoComparar && window.COMPARATIVO) {
    var c = COMPARATIVO;
    var linhas = c.linhas
      .map(function (l) {
        return (
          "<tr>" +
            '<th scope="row">' + l.rotulo + "</th>" +
            "<td>" + l.x12 + "</td>" +
            "<td>" + l.x13 + "</td>" +
          "</tr>"
        );
      })
      .join("");

    alvoComparar.innerHTML =
      '<div class="comparar__topo">' +
        "<div>" +
          '<span class="rotulo">Comparativo</span>' +
          '<h2 class="titulo-secao">' + c.titulo + "</h2>" +
        "</div>" +
        '<p class="comparar__intro">' + c.intro + "</p>" +
      "</div>" +
      '<div class="comparar__tabela-wrap">' +
        '<table class="tabela-comparar">' +
          "<thead><tr>" +
            '<th scope="col">Característica</th>' +
            '<th scope="col">X12</th>' +
            '<th scope="col">X13 <span class="micro">2027</span></th>' +
          "</tr></thead>" +
          "<tbody>" + linhas + "</tbody>" +
        "</table>" +
      "</div>" +
      '<div class="comparar__base">' +
        '<p class="comparar__nota">' + c.nota + "</p>" +
        '<div class="comparar__acoes">' +
          '<a class="btn btn--secundario" href="produto.html?modelo=x12">Ver X12</a>' +
          '<a class="btn btn--acento" href="produto.html?modelo=x13">Ver X13</a>' +
        "</div>" +
      "</div>";
  }
})();
