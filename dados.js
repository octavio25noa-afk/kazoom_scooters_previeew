/* ==========================================================================
   KAZOOM SCOOTERS — dados do site
   Só entra aqui o que foi confirmado no perfil público, no Linktree ou nas
   publicações da loja. O que não foi confirmado fica como "Consultar".
   Ver VALIDAR.md antes de publicar.
   ========================================================================== */

const KZ = {
  nome: "Kazoom Scooters",
  cidade: "Gaspar",
  uf: "SC",
  endereco: "Rua Niterói, 419",
  bairro: "Margem Esquerda",
  cep: "89116-680",
  enderecoCompleto: "Rua Niterói, 419 — Margem Esquerda, Gaspar/SC",
  whatsapp: "5515992454862",
  whatsappExibicao: "(15) 99245-4862",
  instagram: "https://www.instagram.com/kazoomscooters/",
  instagramHandle: "@kazoomscooters",
  seguidores: "8.199",
  facebook: "https://www.facebook.com/profile.php?id=61593583334212",
  linktree: "https://linktr.ee/kazoomscooters",
  mapa: "https://www.google.com/maps/place/?q=place_id:ChIJ2YGWkGIj35QRZDGiLfM1tl8",
  horario: "Horário confirmado no WhatsApp"
};

const MODELOS = [
  {
    id: "x12",
    nome: "X12",
    versao: "",
    nomeCompleto: "X12",
    selo: "Dia a dia",
    titulo: "Conforto para a rotina.",
    chamada: "Conforto e segurança no dia a dia",
    resumo:
      "Guidão mais alto e pisca-alerta. A escolha de quem quer uma postura mais confortável e mais segurança no trânsito.",
    descricao:
      "A X12 é a versão que a Kazoom indica para o uso diário: o guidão mais alto muda a postura e o pisca-alerta ajuda a ser visto na rua. Motor de 1000 W e autonomia de 40 a 60 km, segundo a loja.",
    destaques: [
      "Pisca-alerta para segurança no trânsito",
      "Guidão mais alto, postura mais confortável",
      "Motor de 1000 W e autonomia de 40 a 60 km"
    ],
    cardSpecs: [
      { rotulo: "Motor", valor: "1000 W" },
      { rotulo: "Autonomia", valor: "40 a 60 km" },
      { rotulo: "Pisca-alerta", valor: "Sim" }
    ],
    specs: [
      { rotulo: "Motor", valor: "1000 W" },
      { rotulo: "Autonomia", valor: "40 a 60 km" },
      { rotulo: "Baterias", valor: "Consultar" },
      { rotulo: "Pisca-alerta", valor: "Sim" },
      { rotulo: "Guidão alto", valor: "Sim" },
      { rotulo: "Suporte de celular", valor: "Consultar" },
      { rotulo: "Carregador integrado", valor: "Consultar" },
      { rotulo: "Espaço para 2 baterias", valor: "Consultar" }
    ],
    ficha: [
      { rotulo: "Linha", valor: "X12" },
      { rotulo: "Motor", valor: "1000 W" },
      { rotulo: "Autonomia", valor: "40 a 60 km (dados da loja)" },
      { rotulo: "Pisca-alerta", valor: "Sim" },
      { rotulo: "Guidão", valor: "Mais alto que a X13" },
      { rotulo: "Baterias", valor: "Consultar disponibilidade" },
      { rotulo: "Velocidade máxima", valor: "Consultar" },
      { rotulo: "Freios, pneus e peso", valor: "Consultar" }
    ],
    faq: [
      {
        p: "A X12 é boa para quem está começando?",
        r: "A loja posiciona a X12 como a opção de conforto e segurança no dia a dia. O melhor jeito de decidir é fazer o test drive em Gaspar e comparar com a X13."
      },
      {
        p: "Qual é o valor da X12?",
        r: "A Kazoom não publica preço no perfil. O valor, as formas de pagamento e a disponibilidade são confirmados no WhatsApp da loja."
      },
      {
        p: "A autonomia de 40 a 60 km é garantida?",
        r: "É o número informado pela loja. A autonomia real varia com peso, relevo, velocidade, calibragem e uso do acelerador."
      }
    ],
    fotos: [
      "assets/scooters/x12-1.jpg",
      "assets/scooters/x12-2.jpg",
      "assets/scooters/x12-3.jpg",
      "assets/scooters/x12-4.jpg"
    ],
    vistas: ["Lateral", "Frente", "Painel", "Detalhe"],
    placeholder: "assets/placeholders/x12.svg",
    numero: "01"
  },
  {
    id: "x13",
    nome: "X13",
    versao: "2027",
    nomeCompleto: "X13 2027",
    selo: "Trabalho",
    titulo: "Para quem roda o dia inteiro.",
    chamada: "Para quem usa no trabalho e roda bastante",
    resumo:
      "Suporte de celular, carregador integrado e espaço para duas baterias. Feita para quem usa a scooter como ferramenta de trabalho.",
    descricao:
      "A X13 é a escolha da Kazoom para quem roda muito. O suporte de celular com carregador integrado resolve a navegação e a bateria do celular, e o espaço para duas baterias leva a autonomia a 100 km ou mais, segundo a loja.",
    destaques: [
      "Até 100 km+ de autonomia com 2 baterias",
      "Suporte de celular com carregador integrado",
      "Espaço para 2 baterias"
    ],
    cardSpecs: [
      { rotulo: "Motor", valor: "1000 W" },
      { rotulo: "Autonomia", valor: "40 a 60 km" },
      { rotulo: "Com 2 baterias", valor: "Até 100 km+" }
    ],
    specs: [
      { rotulo: "Motor", valor: "1000 W" },
      { rotulo: "Autonomia", valor: "40 a 60 km com 1 bateria" },
      { rotulo: "Com 2 baterias", valor: "Até 100 km+" },
      { rotulo: "Espaço para 2 baterias", valor: "Sim" },
      { rotulo: "Suporte de celular", valor: "Sim" },
      { rotulo: "Carregador integrado", valor: "Sim" },
      { rotulo: "Pisca-alerta", valor: "Consultar" },
      { rotulo: "Guidão alto", valor: "Consultar" }
    ],
    ficha: [
      { rotulo: "Linha", valor: "X13 2027" },
      { rotulo: "Motor", valor: "1000 W" },
      { rotulo: "Autonomia", valor: "40 a 60 km com 1 bateria" },
      { rotulo: "Com 2 baterias", valor: "Até 100 km+ (dados da loja)" },
      { rotulo: "Suporte de celular", valor: "Com carregador integrado" },
      { rotulo: "Espaço para baterias", valor: "2 baterias" },
      { rotulo: "Velocidade máxima", valor: "Consultar" },
      { rotulo: "Freios, pneus e peso", valor: "Consultar" }
    ],
    faq: [
      {
        p: "A X13 vem com duas baterias?",
        r: "A X13 tem espaço para duas baterias. A configuração vendida, o valor e a disponibilidade de cada versão são confirmados no WhatsApp da loja."
      },
      {
        p: "A X13 é melhor para trabalho?",
        r: "É assim que a loja posiciona o modelo: suporte de celular com carregador e espaço para a segunda bateria, para quem roda bastante. O test drive mostra se ela encaixa na sua rotina."
      },
      {
        p: "Qual é o valor da X13 2027?",
        r: "A Kazoom não publica preço no perfil. Chame no WhatsApp para receber valor, condições e disponibilidade."
      }
    ],
    fotos: [
      "assets/scooters/x13-1.jpg",
      "assets/scooters/x13-2.jpg",
      "assets/scooters/x13-3.jpg",
      "assets/scooters/x13-4.jpg"
    ],
    vistas: ["Lateral", "Frente", "Painel", "Detalhe"],
    placeholder: "assets/placeholders/x13.svg",
    numero: "02"
  },
  {
    id: "jet",
    nome: "JET",
    versao: "2027",
    nomeCompleto: "JET 2027",
    selo: "Novidade",
    titulo: "A nova geração chegou.",
    chamada: "A novidade 2027 na Kazoom",
    resumo:
      "A JET 2027 já está na loja para test drive. Ficha técnica, valor e disponibilidade são confirmados direto com a loja.",
    descricao:
      "A JET 2027 chegou à Kazoom e já aparece nos test drives da loja. Como a ficha técnica completa ainda não foi publicada, o caminho mais rápido é chamar no WhatsApp e combinar uma visita.",
    destaques: [
      "Linha 2027",
      "Test drive na loja de Gaspar",
      "Ficha técnica e valor no WhatsApp"
    ],
    cardSpecs: [
      { rotulo: "Linha", valor: "2027" },
      { rotulo: "Test drive", valor: "Sim, na loja" },
      { rotulo: "Motor", valor: "Consultar" }
    ],
    specs: [
      { rotulo: "Linha", valor: "2027" },
      { rotulo: "Motor", valor: "Consultar" },
      { rotulo: "Autonomia", valor: "Consultar" },
      { rotulo: "Baterias", valor: "Consultar" },
      { rotulo: "Test drive", valor: "Sim, na loja" },
      { rotulo: "Valor", valor: "Sob consulta" }
    ],
    ficha: [
      { rotulo: "Linha", valor: "JET 2027" },
      { rotulo: "Motor", valor: "Consultar" },
      { rotulo: "Autonomia", valor: "Consultar" },
      { rotulo: "Baterias", valor: "Consultar" },
      { rotulo: "Velocidade máxima", valor: "Consultar" },
      { rotulo: "Freios, pneus e peso", valor: "Consultar" },
      { rotulo: "Valor", valor: "Sob consulta" }
    ],
    faq: [
      {
        p: "A JET 2027 já está disponível para test drive?",
        r: "Sim. A JET 2027 está na loja para test drive. Chame no WhatsApp para confirmar o horário e a disponibilidade da unidade de teste."
      },
      {
        p: "Quais são as especificações da JET 2027?",
        r: "A ficha técnica completa ainda não foi publicada no perfil. Peça os dados atualizados no WhatsApp antes de decidir."
      }
    ],
    fotos: [
      "assets/scooters/jet-1.jpg",
      "assets/scooters/jet-2.jpg",
      "assets/scooters/jet-3.jpg",
      "assets/scooters/jet-4.jpg"
    ],
    vistas: ["Lateral", "Frente", "Painel", "Detalhe"],
    placeholder: "assets/placeholders/jet.svg",
    numero: "03"
  }
];

/* Comparativo publicado pela loja no Instagram.
   O que não foi dito fica como "Consultar" — não inventamos ausência. */
const COMPARATIVO = {
  titulo: "X12 ou X13?",
  intro:
    "As duas têm motor de 1000 W e autonomia de 40 a 60 km. A diferença aparece no jeito de usar.",
  linhas: [
    { rotulo: "Motor", x12: "1000 W", x13: "1000 W" },
    { rotulo: "Autonomia", x12: "40 a 60 km", x13: "40 a 60 km · até 100 km+ com 2 baterias" },
    { rotulo: "Pisca-alerta", x12: "Sim", x13: "Consultar" },
    { rotulo: "Guidão mais alto", x12: "Sim", x13: "Consultar" },
    { rotulo: "Suporte de celular + carregador", x12: "Consultar", x13: "Sim" },
    { rotulo: "Espaço para 2 baterias", x12: "Consultar", x13: "Sim" }
  ],
  nota:
    "Diferenças publicadas pela Kazoom no Instagram. Confirme a versão disponível antes de fechar a compra."
};

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */

function acharModelo(id) {
  return MODELOS.find(function (m) { return m.id === id; }) || null;
}

function linkWhatsApp(mensagem) {
  var texto = mensagem || "Olá! Vim pelo site da Kazoom e quero saber mais sobre as scooters.";
  return "https://wa.me/" + KZ.whatsapp + "?text=" + encodeURIComponent(texto);
}

function linkModelo(id) {
  return "produto.html?modelo=" + encodeURIComponent(id);
}

function mensagemModelo(modelo, assunto) {
  var nome = modelo.nomeCompleto || modelo.nome;
  if (assunto === "test-drive") {
    return "Olá! Vim pelo site da Kazoom e quero agendar um test drive da " + nome + ". Pode me passar os horários?";
  }
  return "Olá! Vim pelo site da Kazoom e quero saber o valor e a disponibilidade da " + nome + ".";
}

window.KZ = KZ;
window.MODELOS = MODELOS;
window.COMPARATIVO = COMPARATIVO;
window.acharModelo = acharModelo;
window.linkWhatsApp = linkWhatsApp;
window.linkModelo = linkModelo;
window.mensagemModelo = mensagemModelo;
