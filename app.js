/* ==========================================================================
   KAZOOM SCOOTERS — núcleo do site
   Header, menu, revelações, cookies (LGPD), formulário de test drive e
   pequenos helpers. Sem dependências.
   ========================================================================== */
(function () {
  "use strict";

  var doc = document;
  var html = doc.documentElement;

  /* ------------------------------------------------------------------------
     Utilidades
     ---------------------------------------------------------------------- */
  function $(sel, ctx) {
    return (ctx || doc).querySelector(sel);
  }

  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  }

  function focoEm(el) {
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
    } catch (e) {
      el.focus();
    }
  }

  function escapar(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ------------------------------------------------------------------------
     Header com estado ao rolar
     ---------------------------------------------------------------------- */
  var header = $("[data-header]");
  var ultimoScroll = 0;

  function aoRolar() {
    if (!header) return;
    var y = window.scrollY || window.pageYOffset;
    if (y > 8) header.classList.add("header--rolado");
    else header.classList.remove("header--rolado");
    ultimoScroll = y;
  }

  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  /* ------------------------------------------------------------------------
     Menu mobile — painel com focus trap
     ---------------------------------------------------------------------- */
  var painelMenu = $('[data-painel="menu"]');
  var btnMenu = $("[data-abrir-menu]");
  var focoAnterior = null;

  function elementosFocaveis(ctx) {
    return $$(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ctx
    ).filter(function (el) {
      if (el.tabIndex < 0 && el !== doc.activeElement) return false;
      return el.getClientRects().length > 0 || el === doc.activeElement;
    });
  }

  function abrirMenu() {
    if (!painelMenu) return;
    focoAnterior = doc.activeElement;
    painelMenu.classList.add("aberto");
    painelMenu.removeAttribute("aria-hidden");
    if (btnMenu) btnMenu.setAttribute("aria-expanded", "true");
    doc.body.classList.add("painel-aberto");
    var primeiro = elementosFocaveis(painelMenu)[0];
    setTimeout(function () {
      focoEm(primeiro || $("[data-fechar-menu]", painelMenu));
    }, 40);
  }

  function fecharMenu() {
    if (!painelMenu) return;
    painelMenu.classList.remove("aberto");
    painelMenu.setAttribute("aria-hidden", "true");
    if (btnMenu) btnMenu.setAttribute("aria-expanded", "false");
    doc.body.classList.remove("painel-aberto");
    if (focoAnterior && typeof focoAnterior.focus === "function") focoEm(focoAnterior);
    focoAnterior = null;
  }

  if (btnMenu) {
    btnMenu.addEventListener("click", function () {
      if (painelMenu.classList.contains("aberto")) fecharMenu();
      else abrirMenu();
    });
  }

  if (painelMenu) {
    painelMenu.setAttribute("aria-hidden", "true");
    $$("[data-fechar-menu]", painelMenu).forEach(function (b) {
      b.addEventListener("click", fecharMenu);
    });

    /* Fecha o painel ao escolher um destino, inclusive âncoras da mesma página. */
    $$("a[href]", painelMenu).forEach(function (link) {
      link.addEventListener("click", fecharMenu);
    });

    painelMenu.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        fecharMenu();
        return;
      }
      if (e.key !== "Tab") return;
      var focaveis = elementosFocaveis(painelMenu);
      if (!focaveis.length) return;
      var primeiro = focaveis[0];
      var ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && doc.activeElement === primeiro) {
        e.preventDefault();
        focoEm(ultimo);
      } else if (!e.shiftKey && doc.activeElement === ultimo) {
        e.preventDefault();
        focoEm(primeiro);
      }
    });
  }

  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && painelMenu && painelMenu.classList.contains("aberto")) {
      fecharMenu();
    }
  });

  /* Se a janela crescer para o layout desktop, fecha o painel mobile. */
  var mqDesktop = window.matchMedia("(min-width: 961px)");
  function fecharMenuNoDesktop(e) {
    if (e.matches && painelMenu && painelMenu.classList.contains("aberto")) fecharMenu();
  }
  if (mqDesktop.addEventListener) mqDesktop.addEventListener("change", fecharMenuNoDesktop);
  else if (mqDesktop.addListener) mqDesktop.addListener(fecharMenuNoDesktop);

  /* ------------------------------------------------------------------------
     Revelação de seções — com rede de segurança
     ---------------------------------------------------------------------- */
  var revelaveis = $$("[data-reveal]");

  function revelarTudo() {
    revelaveis.forEach(function (el) {
      el.classList.add("revelado");
    });
  }

  if ("IntersectionObserver" in window && revelaveis.length) {
    var obs = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("revelado");
            obs.unobserve(entrada.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revelaveis.forEach(function (el) {
      obs.observe(el);
    });
    setTimeout(revelarTudo, 1600);
  } else {
    revelarTudo();
  }

  /* ------------------------------------------------------------------------
     Imagens com fallback para o placeholder
     ---------------------------------------------------------------------- */
  function ligarFallback(img) {
    if (!img || img.dataset.fallbackLigado === "1") return;
    img.dataset.fallbackLigado = "1";
    img.addEventListener("error", function () {
      var fallback = img.getAttribute("data-fallback");
      if (fallback && img.getAttribute("src") !== fallback) {
        img.setAttribute("src", fallback);
      }
    });
    if (img.complete && img.naturalWidth === 0) {
      var f = img.getAttribute("data-fallback");
      if (f) img.setAttribute("src", f);
    }
  }

  $$("img[data-fallback]").forEach(ligarFallback);
  window.ligarFallback = ligarFallback;

  /* Tenta carregar a foto oficial; se não existir, mantém o placeholder.
     Assim o site nunca mostra imagem quebrada. */
  function carregarFoto(img) {
    if (!img) return;
    var real = img.getAttribute("data-real");
    if (!real || img.dataset.realLigado === "1") return;
    img.dataset.realLigado = "1";
    var teste = new Image();
    teste.onload = function () {
      img.src = real;
      var altReal = img.getAttribute("data-alt-real");
      if (altReal) img.alt = altReal;
    };
    teste.src = real;
  }

  $$("img[data-real]").forEach(carregarFoto);
  window.carregarFoto = carregarFoto;
  window.carregarFotos = function (ctx) {
    $$("img[data-real]", ctx || doc).forEach(carregarFoto);
  };

  /* ------------------------------------------------------------------------
     Copiar endereço
     ---------------------------------------------------------------------- */
  $$("[data-copiar-endereco]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var texto = btn.getAttribute("data-copiar-endereco") || "";
      var rotulo = btn.querySelector("[data-copiar-rotulo]");
      var original = rotulo ? rotulo.textContent : btn.textContent;

      function ok() {
        if (rotulo) rotulo.textContent = "Endereço copiado";
        else btn.textContent = "Endereço copiado";
        setTimeout(function () {
          if (rotulo) rotulo.textContent = original;
          else btn.textContent = original;
        }, 2200);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(texto).then(ok).catch(function () {});
      } else {
        var area = doc.createElement("textarea");
        area.value = texto;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        doc.body.appendChild(area);
        area.select();
        try { doc.execCommand("copy"); ok(); } catch (e) {}
        doc.body.removeChild(area);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Cookies / LGPD
     Só armazenamento necessário. Não há analytics nem marketing instalados.
     ---------------------------------------------------------------------- */
  var CHAVE_COOKIES = "kazoom:cookies";
  var banner = $("[data-cookies]");
  var prefs = $("#prefs-cookies");

  function lerCookies() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE_COOKIES) || "null");
    } catch (e) {
      return null;
    }
  }

  function salvarCookies(escolha) {
    try {
      localStorage.setItem(
        CHAVE_COOKIES,
        JSON.stringify({
          necessarios: true,
          analiticos: false,
          marketing: false,
          em: new Date().toISOString()
        })
      );
    } catch (e) {}
  }

  function esconderBanner() {
    if (banner) banner.hidden = true;
    doc.body.classList.remove("cookies-aberto");
  }

  function mostrarBanner() {
    if (!banner) return;
    banner.hidden = false;
    doc.body.classList.add("cookies-aberto");
  }

  if (banner) {
    var escolha = lerCookies();
    if (!escolha) {
      setTimeout(mostrarBanner, 900);
    } else {
      banner.hidden = true;
    }

    $$("[data-aceitar-cookies]", banner).forEach(function (b) {
      b.addEventListener("click", function () {
        salvarCookies();
        esconderBanner();
      });
    });
  }

  if (prefs) {
    $$("[data-abrir-prefs]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (typeof prefs.showModal === "function") prefs.showModal();
        else prefs.setAttribute("open", "");
      });
    });

    $$("[data-fechar-prefs]", prefs).forEach(function (b) {
      b.addEventListener("click", function () {
        if (typeof prefs.close === "function") prefs.close();
        else prefs.removeAttribute("open");
      });
    });

    var salvarPrefs = $("[data-salvar-prefs]", prefs);
    if (salvarPrefs) {
      salvarPrefs.addEventListener("click", function () {
        salvarCookies();
        if (typeof prefs.close === "function") prefs.close();
        else prefs.removeAttribute("open");
        esconderBanner();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Formulário de test drive → WhatsApp
     ---------------------------------------------------------------------- */
  var formTeste = $("[data-form-teste]");

  if (formTeste) {
    formTeste.addEventListener("submit", function (e) {
      e.preventDefault();

      var nome = formTeste.elements.nome ? formTeste.elements.nome.value.trim() : "";
      var modelo = formTeste.elements.modelo ? formTeste.elements.modelo.value : "";
      var periodo = formTeste.elements.periodo ? formTeste.elements.periodo.value : "";
      var duvida = formTeste.elements.duvida ? formTeste.elements.duvida.value.trim() : "";
      var status = $("[data-form-status]", formTeste);
      var campoFoco = null;

      if (!nome) campoFoco = formTeste.elements.nome;
      else if (!modelo) campoFoco = formTeste.elements.modelo;

      if (campoFoco) {
        if (status) status.textContent = "Preencha seu nome e escolha um modelo para continuar.";
        campoFoco.focus();
        return;
      }

      var msg =
        "Olá! Vim pelo site da Kazoom e quero agendar um test drive.\n\n" +
        "Nome: " + nome + "\n" +
        "Modelo: " + (modelo === "qualquer" ? "Quero orientação da loja" : modelo) + "\n" +
        "Melhor período: " + (periodo || "A combinar") + "\n" +
        (duvida ? "Dúvida: " + duvida + "\n" : "") +
        "\nPode me passar os horários disponíveis?";

      var url = "https://wa.me/" + (window.KZ ? KZ.whatsapp : "5515992454862") + "?text=" + encodeURIComponent(msg);
      if (status) status.textContent = "Abrindo o WhatsApp com sua mensagem pronta…";
      window.open(url, "_blank", "noopener");
    });
  }

  /* ------------------------------------------------------------------------
     Formulário curto de contato (se existir em alguma página)
     ---------------------------------------------------------------------- */
  $$("[data-form-contato]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nome = form.elements.nome ? form.elements.nome.value.trim() : "";
      var msg = form.elements.mensagem ? form.elements.mensagem.value.trim() : "";
      var status = $("[data-form-status]", form);
      if (!nome || !msg) {
        if (status) status.textContent = "Preencha nome e mensagem para continuar.";
        if (!nome && form.elements.nome) form.elements.nome.focus();
        else if (form.elements.mensagem) form.elements.mensagem.focus();
        return;
      }
      var texto =
        "Olá! Vim pelo site da Kazoom.\n\n" +
        "Nome: " + nome + "\n" +
        (form.elements.assunto ? "Assunto: " + form.elements.assunto.value + "\n" : "") +
        "Mensagem: " + msg;
      if (status) status.textContent = "Abrindo o WhatsApp com sua mensagem pronta…";
      window.open("https://wa.me/" + (window.KZ ? KZ.whatsapp : "5515992454862") + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
    });
  });

  /* ------------------------------------------------------------------------
     Navegação lateral das políticas — destaca a seção visível
     ---------------------------------------------------------------------- */
  var docNav = $("[data-doc-nav]");
  if (docNav && "IntersectionObserver" in window) {
    var links = $$("a[href^='#']", docNav);
    var secoes = links
      .map(function (a) {
        return doc.getElementById(a.getAttribute("href").slice(1));
      })
      .filter(Boolean);

    var obsDoc = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (!entrada.isIntersecting) return;
          links.forEach(function (a) {
            var ativo = a.getAttribute("href") === "#" + entrada.target.id;
            a.classList.toggle("ativo", ativo);
            if (ativo) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    secoes.forEach(function (s) { obsDoc.observe(s); });
  }

  /* ------------------------------------------------------------------------
     Ano no rodapé
     ---------------------------------------------------------------------- */
  $$("[data-ano]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ------------------------------------------------------------------------
     Aviso de ambiente de demonstração? Não. O site é o site.
     ---------------------------------------------------------------------- */
})();
