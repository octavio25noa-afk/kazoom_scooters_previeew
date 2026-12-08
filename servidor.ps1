# Servidor local simples para testar o site (sem Node/Python).
# Uso: powershell -File tools\servidor.ps1
# Depois abra http://localhost:8123/

$ErrorActionPreference = "Stop"
$raiz = Split-Path -Parent $PSScriptRoot
$porta = 8123

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$porta/")
$listener.Start()
Write-Host "Servindo $raiz em http://localhost:$porta/"

while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $caminho = $ctx.Request.Url.LocalPath.TrimStart("/")
  if ([string]::IsNullOrWhiteSpace($caminho)) { $caminho = "index.html" }
  $caminho = $caminho -replace "/", "\"
  $arquivo = Join-Path $raiz $caminho

  try {
    if (Test-Path $arquivo -PathType Leaf) {
      $bytes = [IO.File]::ReadAllBytes($arquivo)
      $ext = [IO.Path]::GetExtension($arquivo).ToLowerInvariant()
      $mime = switch ($ext) {
        ".html" { "text/html; charset=utf-8" }
        ".css"  { "text/css; charset=utf-8" }
        ".js"   { "application/javascript; charset=utf-8" }
        ".svg"  { "image/svg+xml" }
        ".jpg"  { "image/jpeg" }
        ".jpeg" { "image/jpeg" }
        ".png"  { "image/png" }
        ".txt"  { "text/plain; charset=utf-8" }
        ".xml"  { "application/xml; charset=utf-8" }
        default { "application/octet-stream" }
      }
      $ctx.Response.ContentType = $mime
      $ctx.Response.ContentLength64 = $bytes.Length
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $ctx.Response.StatusCode = 404
      $corpo = [Text.Encoding]::UTF8.GetBytes("404")
      $ctx.Response.ContentType = "text/plain; charset=utf-8"
      $ctx.Response.ContentLength64 = $corpo.Length
      $ctx.Response.OutputStream.Write($corpo, 0, $corpo.Length)
    }
  } catch {
    Write-Warning $_.Exception.Message
    $ctx.Response.StatusCode = 500
  } finally {
    $ctx.Response.OutputStream.Close()
  }
}
