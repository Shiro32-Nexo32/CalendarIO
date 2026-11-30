$ErrorActionPreference = "Stop"

$root = [IO.Path]::GetFullPath((Split-Path -Parent $MyInvocation.MyCommand.Path))
$rootPrefix = $root.TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
$prefix = "http://127.0.0.1:8765/"

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "text/javascript; charset=utf-8"
    ".svg"  = "image/svg+xml"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".webp" = "image/webp"
    ".gif"  = "image/gif"
    ".ico"  = "image/x-icon"
    ".mp3"  = "audio/mpeg"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)

try {
    $listener.Start()
} catch {
    Write-Host "No se ha podido iniciar el servidor local en $prefix" -ForegroundColor Red
    Write-Host "Comprueba que el puerto 8765 esté libre y vuelve a intentarlo."
    Write-Host $_.Exception.Message
    Read-Host "Pulsa Intro para cerrar"
    exit 1
}

Write-Host ""
Write-Host "CalendarIO está funcionando solo en este ordenador." -ForegroundColor Green
Write-Host "Dirección: $prefix" -ForegroundColor Cyan
Write-Host "No cierres esta ventana mientras uses el calendario."
Write-Host "Pulsa Ctrl+C para detenerlo."
Write-Host ""

Start-Process $prefix

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        try {
            $relativePath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart("/"))
            if ([string]::IsNullOrWhiteSpace($relativePath)) {
                $relativePath = "index.html"
            }

            $filePath = [IO.Path]::GetFullPath((Join-Path $root $relativePath))
            if (-not $filePath.StartsWith($rootPrefix, [StringComparison]::OrdinalIgnoreCase)) {
                $context.Response.StatusCode = 403
                $body = [Text.Encoding]::UTF8.GetBytes("403 - Acceso denegado")
                $context.Response.ContentType = "text/plain; charset=utf-8"
                $context.Response.ContentLength64 = $body.Length
                $context.Response.OutputStream.Write($body, 0, $body.Length)
            } elseif (Test-Path -LiteralPath $filePath -PathType Leaf) {
                $body = [IO.File]::ReadAllBytes($filePath)
                $extension = [IO.Path]::GetExtension($filePath).ToLowerInvariant()
                if ($mimeTypes.ContainsKey($extension)) {
                    $context.Response.ContentType = $mimeTypes[$extension]
                } else {
                    $context.Response.ContentType = "application/octet-stream"
                }
                $context.Response.ContentLength64 = $body.Length
                $context.Response.OutputStream.Write($body, 0, $body.Length)
            } else {
                $context.Response.StatusCode = 404
                $body = [Text.Encoding]::UTF8.GetBytes("404 - Archivo no encontrado")
                $context.Response.ContentType = "text/plain; charset=utf-8"
                $context.Response.ContentLength64 = $body.Length
                $context.Response.OutputStream.Write($body, 0, $body.Length)
            }
        } catch {
            try { $context.Response.StatusCode = 500 } catch {}
        } finally {
            try { $context.Response.OutputStream.Close() } catch {}
            try { $context.Response.Close() } catch {}
        }
    }
} finally {
    $listener.Stop()
    $listener.Close()
}
