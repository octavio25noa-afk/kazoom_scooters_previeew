/* ==========================================================================
   KAZOOM — página de produto (?modelo=x12 | x13 | jet)
   O HTML já vem com a X13 2027 preenchida; este script troca o conteúdo
   conforme o modelo da URL.
   ========================================================================== */
(function () {
  "use strict";

  var alvo = document.querySelector("[data-pdp]");
  if (!alvo) return;

  var barraProduto = document.querySelector("[data-barra-produto]");
  var params = new URLSearchParams(window.location.search);
  var id = params.get("modelo") || "x13";
  var modelo = window.acharModelo ? acharModelo(id) : null;

  function $(sel) {
    return document.querySelector(sel);
  }

  function texto(sel, valor) {
    var el = $(sel);
    if (el) el.textContent = valor;
  }

  function html(sel, valor) {
    var el = $(sel);
    if (el) el.innerHTML = valor;
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function check() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  }

  if (!modelo) {
    var titulo404 = "Modelo não encontrado — Kazoom Scooters";
    document.title = titulo404;

    var meta404 = document.querySelector('meta[name="description"]');
    if (meta404) {
      meta404.setAttribute(
        "content",
        "O modelo que você procura não está no site da Kazoom Scooters. Veja X12, X13 2027 e JET 2027 no catálogo ou fale no WhatsApp."
      );
    }
    var ogTitulo404 = document.querySelector('meta[property="og:title"]');
    if (ogTitulo404) ogTitulo404.setAttribute("content", titulo404);
    var ogDesc404 = document.querySelector('meta[property="og:description"]');
    if (ogDesc404) ogDesc404.setAttribute("content", "Modelo não encontrado. Veja os modelos disponíveis na Kazoom Scooters, em Gaspar/SC.");
    if (!document.querySelector('meta[name="robots"]')) {
      var robots404 = document.createElement("meta");
      robots404.name = "robots";
      robots404.content = "noindex";
      document.head.appendChild(robots404);
    }

    alvo.innerHTML =
      '<div class="erro-404" style="min-height:auto;padding-block:var(--e8)">' +
        '<span class="rotulo">Catálogo</span>' +
        '<h1 class="titulo-secao" style="margin-top:16px">Esse modelo não está no site.</h1>' +
        '<p>Os modelos disponíveis hoje são X12, X13 2027 e JET 2027. Se você chegou por um link antigo, comece pelo catálogo.</p>' +
        '<div class="erro-404__acoes">' +
          '<a class="btn btn--acento" href="catalogo.html">Ver modelos</a>' +
          '<a class="btn btn--secundario" href="' + (window.linkWhatsApp ? linkWhatsApp("Olá! Vim pelo site da Kazoom e quero saber quais modelos estão disponíveis.") : "https://wa.me/5515992454862") + '" target="_blank" rel="noopener">Falar no WhatsApp</a>' +
        "</div>" +
      "</div>";
    if (barraProduto) barraProduto.hidden = true;
    return;
  }

  var nomeCompleto = modelo.nomeCompleto || modelo.nome;
  var urlZap = window.linkWhatsApp ? linkWhatsApp(mensagemModelo(modelo)) : "https://wa.me/5515992454862";
  var urlTeste = window.linkWhatsApp ? linkWhatsApp(mensagemModelo(modelo, "test-drive")) : urlZap;

  document.title = nomeCompleto + " — Kazoom Scooters, Gaspar/SC";
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute(
      "content",
      nomeCompleto + " na Kazoom Scooters, em Gaspar/SC. " + modelo.resumo + " Valor e disponibilidade no WhatsApp."
    );
  }
  var ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", nomeCompleto + " — Kazoom Scooters");
  var ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", modelo.resumo);

  texto("[data-pdp-migalha]", nomeCompleto);
  texto("[data-pdp-selo]", modelo.selo);
  texto("[data-pdp-num]", modelo.numero + " / 03");
  texto("[data-pdp-rotulo]", "Linha " + (modelo.versao || "Kazoom") + " · Gaspar/SC");
  texto("[data-pdp-nome]", modelo.nome);
  texto("[data-pdp-versao]", modelo.versao || "");
  texto("[data-pdp-titulo]", modelo.titulo);
  texto("[data-pdp-resumo]", modelo.resumo);
  texto("[data-pdp-descricao]", modelo.descricao);
  texto("[data-barra-nome]", nomeCompleto);

  html(
    "[data-pdp-destaques]",
    modelo.destaques
      .map(function (d) {
        return "<li>" + check() + "<span>" + esc(d) + "</span></li>";
      })
      .join("")
  );

  html(
    "[data-pdp-ficha]",
    modelo.ficha
      .map(function (s) {
        return "<div><dt>" + esc(s.rotulo) + "</dt><dd>" + esc(s.valor) + "</dd></div>";
      })
      .join("")
  );

  html(
    "[data-pdp-faq]",
    modelo.faq
      .map(function (f) {
        return "<details><summary>" + esc(f.p) + "</summary><p>" + esc(f.r) + "</p></details>";
      })
      .join("")
  );

  var zap = document.querySelector("[data-pdp-zap]");
  if (zap) zap.href = urlZap;
  var teste = document.querySelector("[data-pdp-teste]");
  if (teste) teste.href = urlTeste;
  var barraZap = document.querySelector("[data-barra-zap]");
  if (barraZap) barraZap.href = urlZap;

  /* Galeria ---------------------------------------------------------------- */
  var fotoPrincipal = document.querySelector("[data-pdp-foto]");
  var thumbs = document.querySelector("[data-pdp-thumbs]");

  if (fotoPrincipal) {
    fotoPrincipal.src = modelo.placeholder;
    fotoPrincipal.setAttribute("data-real", modelo.fotos[0]);
    fotoPrincipal.alt = "Scooter elétrica " + nomeCompleto + " — vista " + modelo.vistas[0].toLowerCase();
    delete fotoPrincipal.dataset.realLigado;
    if (window.carregarFoto) carregarFoto(fotoPrincipal);
  }

  if (thumbs) {
    thumbs.innerHTML = modelo.fotos
      .map(function (foto, i) {
        return (
          '<button class="pdp__thumb" type="button" aria-pressed="' + (i === 0 ? "true" : "false") + '" aria-label="Ver foto: ' + esc(modelo.vistas[i]) + '">' +
            '<img src="' + esc(modelo.placeholder) + '" data-real="' + esc(foto) + '" alt="" loading="lazy" width="600" height="600">' +
            "<span>" + esc(modelo.vistas[i]) + "</span>" +
          "</button>"
        );
      })
      .join("");

    Array.prototype.forEach.call(thumbs.querySelectorAll(".pdp__thumb"), function (btn, i) {
      var img = btn.querySelector("img");
      if (window.carregarFoto) carregarFoto(img);
      btn.addEventListener("click", function () {
        if (fotoPrincipal) {
          fotoPrincipal.src = img.src;
          fotoPrincipal.setAttribute("data-real", modelo.fotos[i]);
          delete fotoPrincipal.dataset.realLigado;
          if (window.carregarFoto) carregarFoto(fotoPrincipal);
          fotoPrincipal.alt = "Scooter elétrica " + nomeCompleto + " — vista " + modelo.vistas[i].toLowerCase();
        }
        Array.prototype.forEach.call(thumbs.querySelectorAll(".pdp__thumb"), function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
      });
    });
  }

  /* Relacionados ----------------------------------------------------------- */
  var relacionados = document.querySelector("[data-pdp-relacionados]");
  if (relacionados && window.cardModelo) {
    relacionados.innerHTML = MODELOS.filter(function (m) {
      return m.id !== modelo.id;
    })
      .map(function (m, i) {
        return cardModelo(m, { atraso: i });
      })
      .join("");
    if (window.carregarFotos) carregarFotos(relacionados);
  }

  /* Barra fixa de compra: aparece só depois que a pessoa rola a página. */
  if (barraProduto) {
    var atualizarBarraProduto = function () {
      barraProduto.hidden = window.scrollY < 420;
    };
    window.addEventListener("scroll", atualizarBarraProduto, { passive: true });
    atualizarBarraProduto();
  }
})();
