# Tiny local web server for testing (no install needed). Every page load rebuilds the test page from the
# project files, so you always see the latest code. Stop it with Ctrl+C or by closing the window.
# For testing only: it is never part of the game or the published build.
param(
  [string]$Root = (Split-Path $PSScriptRoot -Parent),  # the project folder
  [int]$Port = 5180
)
$builder = Join-Path $PSScriptRoot "make-test-page.ps1"
$page = Join-Path ([IO.Path]::GetTempPath()) "butterfly-test.html"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")  # only this computer can reach it
$listener.Start()
Write-Output "Serving on http://localhost:$Port/"
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    # /raw/<file> serves a project file as plain text, so the GitHub upload page in Claude's browser can read it.
    $ctx.Response.Headers.Add("Access-Control-Allow-Origin", "https://github.com")
    $ctx.Response.Headers.Add("Access-Control-Allow-Private-Network", "true")
    if ($ctx.Request.HttpMethod -eq "OPTIONS") {
      $bytes = [byte[]]@()
    } elseif ($path.StartsWith("/raw/") -and $path -notmatch '\.\.') {
      $file = Join-Path $Root ($path.Substring(5) -replace '/', '\')
      if (Test-Path $file -PathType Leaf) {
        $bytes = [IO.File]::ReadAllBytes($file)
        $ctx.Response.ContentType = "text/plain; charset=utf-8"
        $ctx.Response.Headers.Add("Cache-Control", "no-store")
      } else { $ctx.Response.StatusCode = 404; $bytes = [Text.Encoding]::UTF8.GetBytes("not found") }
    } elseif ($path -eq "/") {
      & $builder -Root $Root -Out $page | Out-Null
      $bytes = [IO.File]::ReadAllBytes($page)
      $ctx.Response.ContentType = "text/html; charset=utf-8"
      $ctx.Response.Headers.Add("Cache-Control", "no-store")
    } else {
      $ctx.Response.StatusCode = 404
      $bytes = [Text.Encoding]::UTF8.GetBytes("not found")
    }
    # A HEAD request only asks whether the page exists, so it gets no body.
    if ($ctx.Request.HttpMethod -ne "HEAD") { $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length) }
  } catch { Write-Output "error: $_" }
  $ctx.Response.Close()
}
