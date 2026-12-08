# ==========================================================================
# KAZOOM — gera sitemap.xml com o domínio final.
#
# Uso:
#   powershell -File tools\gerar-sitemap.ps1 -Dominio https://www.seudominio.com.br
#
# O domínio deve incluir http:// ou https:// e não deve terminar com barra.
# ==========================================================================

param(
  [Parameter(Mandatory = $true)]
  [string]$Dominio
)

$ErrorActionPreference = "Stop"

if ($Dominio -notmatch '^https?://') {
  throw "Informe o domínio com http:// ou https://. Exemplo: https://www.kazoomscooters.com.br"
}

$raiz = Split-Path -Parent $PSScriptRoot
$base = $Dominio.TrimEnd("/")
$utf8 = New-Object System.Text.UTF8Encoding($false)

$paginas = @(
  @{ caminho = "/";                          prioridade = "1.0"; frequencia = "weekly"  },
  @{ caminho = "/catalogo.html";             prioridade = "0.9"; frequencia = "weekly"  },
  @{ caminho = "/produto.html?modelo=x12";   prioridade = "0.8"; frequencia = "monthly" },
  @{ caminho = "/produto.html?modelo=x13";   prioridade = "0.8"; frequencia = "monthly" },
  @{ caminho = "/produto.html?modelo=jet";   prioridade = "0.8"; frequencia = "monthly" },
  @{ caminho = "/ajuda.html";                prioridade = "0.6"; frequencia = "monthly" },
  @{ caminho = "/politicas.html";            prioridade = "0.3"; frequencia = "yearly"  }
)

$linhas = New-Object System.Collections.Generic.List[string]
$linhas.Add('<?xml version="1.0" encoding="UTF-8"?>')
$linhas.Add('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')

foreach ($pagina in $paginas) {
  $linhas.Add("  <url>")
  $linhas.Add("    <loc>$base$($pagina.caminho)</loc>")
  $linhas.Add("    <changefreq>$($pagina.frequencia)</changefreq>")
  $linhas.Add("    <priority>$($pagina.prioridade)</priority>")
  $linhas.Add("  </url>")
}

$linhas.Add("</urlset>")

$destino = Join-Path $raiz "sitemap.xml"
[IO.File]::WriteAllText($destino, ($linhas -join "`r`n") + "`r`n", $utf8)

Write-Host "Sitemap gerado: $destino"
Write-Host "Agora acrescente ao robots.txt:"
Write-Host "Sitemap: $base/sitemap.xml"
