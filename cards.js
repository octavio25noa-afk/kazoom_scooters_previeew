/* ==========================================================================
   KAZOOM — card de modelo reutilizado na home, no catálogo e nos relacionados
   ========================================================================== */
(function () {
  "use strict";

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function seta() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  }

  function cardModelo(m, opcoes) {
    var opts = opcoes || {};
    var href = "produto.html?modelo=" + encodeURIComponent(m.id);
    var specs = (opts.specs === "todas" ? m.specs.slice(0, 6) : m.cardSpecs) || [];
    var specsHtml = specs
      .map(function (s) {
        return '<div class="card-modelo__spec"><dt>' + esc(s.rotulo) + "</dt><dd>" + esc(s.valor) + "</dd></div>";
      })
      .join("");

    var versao = m.versao ? '<span class="card-modelo__versao">' + esc(m.versao) + "</span>" : "";

    return (
      '<article class="card-modelo">' +
        '<a class="card-modelo__midia" href="' + href + '" aria-label="Ver ' + esc(m.nomeCompleto) + '">' +
          '<img class="card-modelo__foto" src="' + esc(m.placeholder) + '" data-real="' + esc(m.fotos[0]) + '" alt="Scooter elétrica ' + esc(m.nomeCompleto) + ' — espaço reservado para foto oficial" data-alt-real="Scooter elétrica ' + esc(m.nomeCompleto) + ' — foto oficial" loading="lazy" width="1200" height="1500">' +
          '<span class="selo selo--acento card-modelo__selo">' + esc(m.selo) + "</span>" +
          '<span class="card-modelo__num">' + esc(m.numero) + " / 03</span>" +
        "</a>" +
        '<div class="card-modelo__corpo">' +
          '<div class="card-modelo__topo">' +
            '<h3 class="card-modelo__nome"><a href="' + href + '">' + esc(m.nome) + "</a></h3>" +
            versao +
          "</div>" +
          '<p class="card-modelo__chamada">' + esc(m.chamada) + "</p>" +
          '<dl class="card-modelo__specs">' + specsHtml + "</dl>" +
          '<div class="card-modelo__rodape">' +
            '<div class="card-modelo__preco"><span>Valor</span><strong>Sob consulta</strong></div>' +
            '<a class="card-modelo__link" href="' + href + '" aria-label="Ver ' + esc(m.nomeCompleto) + '">' + seta() + "</a>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  window.cardModelo = cardModelo;
})();
