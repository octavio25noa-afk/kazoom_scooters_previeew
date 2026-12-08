# Kazoom Scooters — site vitrine

Site estático da **Kazoom Scooters**, loja de scooters elétricas em Gaspar/SC.
HTML, CSS e JavaScript puros, sem build, sem framework e sem carrinho.

A compra não é fechada no site: valores, disponibilidade, test drive e condições
são combinados pelo WhatsApp ou na loja física.

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Home: hero, modelos, comparativo, test drive, loja, Instagram e contato |
| `catalogo.html` | Catálogo com X12, X13 2027 e JET 2027 |
| `produto.html?modelo=x12` | Página da X12 |
| `produto.html?modelo=x13` | Página da X13 2027 |
| `produto.html?modelo=jet` | Página da JET 2027 |
| `ajuda.html` | Central de ajuda, endereço, contato, formulário de test drive e FAQ |
| `politicas.html` | Privacidade, termos, trocas e cookies (minuta para revisão jurídica) |
| `404.html` | Página de erro para hospedagem estática |

## Como abrir

### Opção recomendada: servidor local

O site não precisa de Node, Python ou instalação. Use o servidor em PowerShell
incluído no projeto:

```powershell
powershell -File tools\servidor.ps1
```

Depois abra <http://localhost:8123/>. Para encerrar, use `Ctrl+C` no terminal.

### Opção simples

Também é possível abrir `index.html` diretamente no navegador. Os links entre
páginas e as imagens funcionam por caminho relativo. O servidor local é
recomendado porque reproduz melhor o comportamento de uma hospedagem.

## Estrutura

```text
kazoom-scooters/
├─ index.html
├─ catalogo.html
├─ produto.html
├─ ajuda.html
├─ politicas.html
├─ 404.html
├─ robots.txt
├─ README.md
├─ VALIDAR.md
├─ css/
│  └─ kazoom.css
├─ js/
│  ├─ dados.js       # dados dos modelos, WhatsApp e textos de apoio
│  ├─ app.js         # header, menu, cookies, formulário e fallback de imagens
│  ├─ cards.js       # card de modelo reutilizado
│  ├─ home.js        # renderização da home
│  └─ produto.js     # página de produto dinâmica
├─ assets/
│  ├─ avatar-kazoom.jpg
│  ├─ fonts/         # Inter e Space Grotesk self-hosted + LICENSE.txt
│  ├─ placeholders/  # desenhos técnicos provisórios
│  └─ scooters/      # fotos oficiais (ainda vazio)
└─ tools/
   ├─ montar-chrome.ps1  # sincroniza header/menu/rodapé a partir do index
   ├─ servidor.ps1       # servidor local
   └─ gerar-sitemap.ps1  # gera sitemap.xml quando o domínio existir
```

## Onde editar

- **Modelos, specs, links e textos de WhatsApp:** `js/dados.js`.
- **Header, menu, rodapé, cookies e barra mobile:** edite somente em
  `index.html`, entre os marcadores `<!--@TOPO-->`, `<!--@FIMTOPO-->`,
  `<!--@RODAPE-->` e `<!--@FIMRODAPE-->`. Depois rode:

  ```powershell
  powershell -File tools\montar-chrome.ps1
  ```

  O script copia esse chrome para as outras páginas e ajusta o
  `aria-current="page"` do menu.
- **Aparência, espaçamentos e responsivo:** `css/kazoom.css`.
- **Conteúdo editorial de cada página:** no HTML correspondente.

## Fotos oficiais

O site já reserva os espaços e usa placeholders técnicos. Quando as fotos
chegarem, coloque os arquivos em `assets/scooters/` com estes nomes:

```text
x12-1.jpg  x12-2.jpg  x12-3.jpg  x12-4.jpg
x13-1.jpg  x13-2.jpg  x13-3.jpg  x13-4.jpg
jet-1.jpg  jet-2.jpg  jet-3.jpg  jet-4.jpg
```

Recomendação:

- proporção **4:5** (por exemplo, 1200 × 1500 px);
- JPG com fundo neutro e a scooter inteira no quadro;
- até ~300 KB por arquivo;
- mesma ordem de ângulos para os três modelos: lateral, frente, painel e detalhe.

O JavaScript tenta carregar a foto real; se o arquivo ainda não existir, mantém
o placeholder. Assim o site nunca mostra imagem quebrada. As instruções também
estão em `assets/scooters/README.txt`.

## Fatos confirmados

- Nome: **Kazoom Scooters**.
- Endereço: **Rua Niterói, 419 — Margem Esquerda, Gaspar/SC, CEP 89116-680**.
- WhatsApp divulgado: **(15) 99245-4862** (`5515992454862`).
- Instagram: <https://www.instagram.com/kazoomscooters/>.
- Facebook: <https://www.facebook.com/profile.php?id=61593583334212>.
- Linktree: <https://linktr.ee/kazoomscooters>.
- Google Maps: place ID `ChIJ2YGWkGIj35QRZDGiLfM1tl8`.
- Modelos: **X12**, **X13 2027** e **JET 2027**.
- X12: 1000 W, autonomia de 40 a 60 km, pisca-alerta e guidão mais alto.
- X13 2027: 1000 W, 40 a 60 km com uma bateria, até 100 km+ com duas,
  suporte de celular, carregador integrado e espaço para duas baterias.
- JET 2027: disponível para test drive; ficha completa ainda não publicada.
- Instagram com **8.199 seguidores** no momento da coleta.

> **Atenção:** o WhatsApp divulgado tem DDD **15**, mas a loja fica em Gaspar/SC
> (DDD **47**). O número foi mantido exatamente como publicado pela loja.
> Confirme com o cliente antes de publicar. Veja `VALIDAR.md`.

## O que ainda depende da loja

- Confirmar o WhatsApp (DDD 15 × 47).
- Preços e formas de pagamento.
- Horário de funcionamento.
- CNPJ, razão social e e-mail jurídico/contato.
- Política de garantia, revisão, entrega, frete e troca em loja.
- Ficha técnica completa da JET 2027.
- Fotos oficiais dos três modelos.
- Domínio final para canonical, `sitemap.xml` e `og:url`.
- Arte de compartilhamento 1200 × 630 para `og:image` (hoje usa o avatar).
- Revisão jurídica das políticas e do aviso de cookies.

O site não inventa esses dados: onde não há confirmação, a página mostra
“sob consulta”, “a combinar” ou orienta a falar com a loja.

## Cookies e privacidade

- O site guarda apenas a escolha de cookies no `localStorage`, na chave
  `kazoom:cookies`.
- Não há Google Analytics, pixel de marketing, formulário com back-end nem
  banco de dados.
- As fontes são self-hosted em `assets/fonts/`; o site não faz requisição ao
  Google Fonts.
- Links para Instagram, Facebook, Linktree, Google Maps e WhatsApp levam a
  serviços externos com políticas próprias.

## Publicação

1. Rode a validação descrita em `VALIDAR.md`.
2. Confirme os dados pendentes com a loja.
3. Envie o conteúdo para uma hospedagem estática com HTTPS.
4. **Não é necessário enviar a pasta `tools/`** para produção. Ela é usada
   apenas no computador local. O `robots.txt` também bloqueia `/tools/`.
5. Quando o domínio final estiver definido, gere o sitemap:

   ```powershell
   powershell -File tools\gerar-sitemap.ps1 -Dominio https://www.seudominio.com.br
   ```

   Depois acrescente ao `robots.txt`:

   ```text
   Sitemap: https://www.seudominio.com.br/sitemap.xml
   ```

6. Atualize `og:image` para uma URL absoluta, se a hospedagem exigir.

## Acessibilidade

- Um único `h1` por página.
- Link “Pular para o conteúdo”.
- Menu mobile com foco preso, fechamento por `Esc`, retorno do foco e
  fechamento ao escolher um destino ou voltar ao layout desktop.
- A barra fixa da página de produto só aparece depois da rolagem, para não
  cobrir o título na abertura.
- `aria-current="page"` apenas no link da página atual; Políticas e 404 não
  recebem marca falsa.
- Formulário com labels, validação e status em `aria-live`.
- Imagens com `alt`; miniaturas decorativas usam `alt=""` e o botão tem
  `aria-label`.
- Contraste conferido para WCAG AA no tema escuro.
- Respeito a `prefers-reduced-motion`.
- Tabelas viram listas empilhadas no mobile.

## Suporte

Dúvidas sobre o site: consulte `VALIDAR.md` e os comentários nos arquivos
`tools/montar-chrome.ps1` e `tools/servidor.ps1`.
