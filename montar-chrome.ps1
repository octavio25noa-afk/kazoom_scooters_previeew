# ==========================================================================
# KAZOOM — replica o chrome (faixa, header, menu, rodapé, WhatsApp e cookies)
# do index.html para as outras páginas.
#
# Regra: mexa no chrome só no index.html e rode este script.
# Uso: powershell -File tools\montar-chrome.ps1
# ==========================================================================

$ErrorActionPreference = "Stop"

$raiz = Split-Path -Parent $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)

function Ler($caminho) {
  return [IO.File]::ReadAllText($caminho, [Text.Encoding]::UTF8)
}

function Gravar($caminho, $texto) {
  [IO.File]::WriteAllText($caminho, $texto, $utf8)
}

$indexCaminho = Join-Path $raiz "index.html"
$index = Ler $indexCaminho

$matchTopo = [regex]::Match($index, '(?s)<!--@TOPO-->.*?<!--@FIMTOPO-->')
$matchRodape = [regex]::Match($index, '(?s)<!--@RODAPE-->.*?<!--@FIMRODAPE-->')

if (-not $matchTopo.Success) { throw "Marcador <!--@TOPO--> não encontrado no index.html" }
if (-not $matchRodape.Success) { throw "Marcador <!--@RODAPE--> não encontrado no index.html" }

$topo = $matchTopo.Value
$rodape = $matchRodape.Value

$avaliadorTopo = [System.Text.RegularExpressions.MatchEvaluator] { param($m) $topo }
$avaliadorRodape = [System.Text.RegularExpressions.MatchEvaluator] { param($m) $rodape }

$paginas = @(
  @{ arquivo = "catalogo.html";  nav = "catalogo" },
  @{ arquivo = "produto.html";   nav = "catalogo" },
  @{ arquivo = "ajuda.html";     nav = "ajuda" },
  @{ arquivo = "politicas.html"; nav = "" },
  @{ arquivo = "404.html";       nav = "" }
)

foreach ($pagina in $paginas) {
  $caminho = Join-Path $raiz $pagina.arquivo
  if (-not (Test-Path $caminho)) {
    Write-Warning "Página não encontrada: $($pagina.arquivo)"
    continue
  }

  $html = Ler $caminho

  $html = [regex]::Replace($html, '(?s)<!--@TOPO-->.*?<!--@FIMTOPO-->', $avaliadorTopo)
  $html = [regex]::Replace($html, '(?s)<!--@RODAPE-->.*?<!--@FIMRODAPE-->', $avaliadorRodape)

  # aria-current="page" no link da página atual, no desktop e no menu mobile.
  $html = $html -replace ' aria-current="page"', ''
  if ($pagina.nav -ne "") {
    $alvo = 'data-nav="' + [regex]::Escape($pagina.nav) + '"'
    $novo = 'data-nav="' + $pagina.nav + '" aria-current="page"'
    $html = $html -replace $alvo, $novo
  }

  Gravar $caminho $html
  Write-Host "Chrome atualizado: $($pagina.arquivo) (nav: $($pagina.nav))"
}

Write-Host "Pronto."
