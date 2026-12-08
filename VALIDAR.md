# Validação — Kazoom Scooters

Este documento separa **o que foi confirmado**, **o que foi testado** e **o que
ainda depende da loja**. O site está pronto para revisão, mas não deve ser
publicado como versão final antes de fechar os itens críticos abaixo.

## 1. Fatos confirmados

Coletados no perfil público do Instagram, no Linktree da loja, em publicações e
no Google Maps:

- Nome: **Kazoom Scooters**.
- Endereço: **Rua Niterói, 419 — Margem Esquerda, Gaspar/SC, CEP 89116-680**.
- WhatsApp divulgado: **(15) 99245-4862** (`5515992454862`).
- Instagram: <https://www.instagram.com/kazoomscooters/>.
- Facebook: <https://www.facebook.com/profile.php?id=61593583334212>.
- Linktree: <https://linktr.ee/kazoomscooters>.
- Google Maps: place ID `ChIJ2YGWkGIj35QRZDGiLfM1tl8`.
- Modelos: **X12**, **X13 2027** e **JET 2027**.
- X12: motor 1000 W, autonomia de 40 a 60 km, pisca-alerta e guidão mais alto.
- X13 2027: motor 1000 W, 40 a 60 km com uma bateria, até 100 km+ com duas,
  suporte de celular, carregador integrado e espaço para duas baterias.
- JET 2027: presente na loja para test drive; ficha completa não publicada.
- Instagram com **8.199 seguidores** no momento da coleta.

## 2. Pendências críticas antes de publicar

| # | Item | Por que importa | Onde ajustar |
|---|---|---|---|
| 1 | **Confirmar o WhatsApp** | O número divulgado tem DDD **15** (São Paulo), mas a loja fica em Gaspar/SC (DDD **47**). Pode ser número portado, erro de digitação ou número comercial da matriz. | `js/dados.js` (`whatsapp` e `whatsappExibicao`) e todos os links estáticos `wa.me/5515992454862` nos HTML |
| 2 | Preços e formas de pagamento | O site usa “Sob consulta” porque a loja não publica valores. | `js/dados.js` e textos das páginas |
| 3 | Horário de funcionamento | Não há horário confirmado no perfil. O site orienta confirmar no WhatsApp. | `ajuda.html` |
| 4 | CNPJ, razão social e e-mail | Necessários para políticas, notas e contato formal. | `politicas.html` e rodapé |
| 5 | Garantia, revisão, entrega e troca | O site não inventa prazos nem regras. | `ajuda.html` e `politicas.html` |
| 6 | Ficha completa da JET 2027 | Só foram confirmados o nome, o test drive e a existência do modelo. | `js/dados.js` |
| 7 | Fotos oficiais | Os espaços estão reservados com placeholders técnicos. | `assets/scooters/` |
| 8 | Domínio final | Falta para `canonical`, `og:url`, `sitemap.xml` e `og:image` absoluto. | `<head>` das páginas e `tools/gerar-sitemap.ps1` |
| 9 | Revisão jurídica | Privacidade, termos, trocas e cookies são uma **minuta** baseada nos fatos do site, não parecer jurídico. | `politicas.html` |

### Alerta sobre o WhatsApp

O número `(15) 99245-4862` foi mantido exatamente como a loja publica. **Não
troque para DDD 47 sem confirmação.** Se o número correto for outro:

1. Atualize `KZ.whatsapp` e `KZ.whatsappExibicao` em `js/dados.js`.
2. Substitua `5515992454862` nos links estáticos dos arquivos HTML.
3. Rode `tools/montar-chrome.ps1` para propagar o chrome.
4. Teste o formulário de test drive e os botões de WhatsApp.

## 3. Testes executados

Rodada feita em **Google Chrome headless**, com viewports de **390, 768, 1024 e
1440 px** (emulação de dispositivo via CDP, não apenas recorte de tela). A
varredura funcional completa foi em 390 e 1440; 768 e 1024 foram checados para
overflow, erros de console e estrutura básica.

| Verificação | Resultado |
|---|---|
| Erros de JavaScript no console | 0 nas páginas testadas |
| Links internos e âncoras | Todos responderam 200 e todos os `#ids` existem |
| Um `h1` por página | Sim |
| `lang="pt-BR"` | Sim |
| Imagens quebradas | 0; placeholders e fallback funcionam |
| `alt` em imagens | Todas têm `alt`; miniaturas decorativas usam `alt=""` |
| Rolagem horizontal | Nenhuma nas páginas e larguras testadas (390, 768, 1024 e 1440 px) |
| Menu mobile | Abre, trava o scroll, prende o foco, fecha com `Esc`, devolve o foco e ajusta `aria-expanded` |
| Tab / Shift+Tab no menu | Volta ao primeiro/último item correto |
| Menu ao escolher um link | Fecha o painel e libera o scroll, inclusive em âncoras da mesma página |
| Menu ao voltar ao desktop | Redimensionar de 390 para 1440 fecha o painel e libera o scroll |
| Banner de cookies | “Entendi” grava a escolha, esconde o banner e libera o WhatsApp flutuante |
| Preferências de cookies | Abre, salva, fecha e esconde o banner |
| Formulário de test drive | Valida nome/modelo e abre o WhatsApp com a mensagem preenchida |
| Galeria da PDP | Miniaturas trocam a foto, atualizam `aria-pressed` e o `alt` |
| Barra fixa da PDP | Oculta no topo, aparece após a rolagem e volta a ocultar no topo; não cobre o título na abertura |
| Modelo inválido (`?modelo=foo`) | Mostra estado “Modelo não encontrado”, oculta a barra do produto e recebe `noindex` |
| Páginas dinâmicas X12, X13 e JET | Título, descrição, ficha, FAQ, galeria e links de WhatsApp atualizam |
| `aria-current` | Marca a página atual no menu desktop e mobile; Políticas e 404 não recebem item atual falso |
| Facebook | Link antigo `/kazoomscooters` foi substituído pelo perfil confirmado `profile.php?id=61593583334212` |
| Fontes | Inter e Space Grotesk self-hosted; sem requisição ao Google Fonts |

### Rotas testadas

- `/`
- `/catalogo.html`
- `/produto.html?modelo=x12`
- `/produto.html?modelo=x13`
- `/produto.html?modelo=jet`
- `/produto.html?modelo=foo`
- `/ajuda.html`
- `/politicas.html`
- `/404.html`

## 4. Testes que ainda não foram feitos

Estes itens **não** foram validados e não devem ser tratados como garantidos:

- Teste em celulares e tablets reais (Android e iPhone).
- Safari, Firefox, Edge e navegadores antigos.
- Leitor de tela real (NVDA, VoiceOver, TalkBack).
- Abertura real do WhatsApp no celular, com o aplicativo instalado.
- Fotos oficiais (os arquivos ainda não existem).
- Hospedagem de produção, HTTPS, cache, compressão e CDN.
- Lighthouse/PageSpeed e Core Web Vitals em rede real.
- Revisão jurídica das políticas e do consentimento de cookies.
- Teste de carga ou formulário com back-end (não existe back-end).
- Comparação pixel-perfect com Figma (não foi fornecido arquivo de design).
- Prévia real do link em WhatsApp, Instagram e Facebook (`og:image` ainda é o avatar quadrado).

## 5. Como testar localmente

```powershell
powershell -File tools\servidor.ps1
```

Abra <http://localhost:8123/> e confira:

1. Home em 390 px e 1440 px.
2. Menu mobile: abrir, Tab, Shift+Tab, `Esc`.
3. Banner de cookies: “Entendi” e “Preferências”.
4. Catálogo e os três produtos.
5. Formulário de test drive na página de ajuda.
6. `produto.html?modelo=foo` para o estado de modelo inválido.
7. `politicas.html` em 390 px para conferir as tabelas empilhadas.

## 6. Checklist antes de publicar

- [ ] WhatsApp confirmado (DDD 15 × 47).
- [ ] Preços, pagamento, garantia, entrega e troca confirmados.
- [ ] Horário de funcionamento confirmado.
- [ ] CNPJ, razão social e e-mail confirmados.
- [ ] Ficha da JET 2027 confirmada.
- [ ] Fotos oficiais enviadas e testadas.
- [ ] Políticas revisadas por responsável jurídico.
- [ ] Domínio final definido.
- [ ] `tools/gerar-sitemap.ps1` executado com o domínio final.
- [ ] `robots.txt` atualizado com a linha `Sitemap:` absoluta.
- [ ] Teste em pelo menos um celular real e um leitor de tela.
- [ ] Backup da versão publicada.
