$ErrorActionPreference = "Stop"

$root = [IO.Path]::GetFullPath((Split-Path -Parent $MyInvocation.MyCommand.Path))
$rootPrefix = $root.TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
$address = [Net.IPAddress]::Loopback
$port = 8765
$url = "http://127.0.0.1:$port/"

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

function Send-HttpResponse {
    param(
        [System.IO.Stream]$Stream,
        [int]$StatusCode,
        [string]$StatusText,
        [string]$ContentType,
        [byte[]]$Body,
        [bool]$SendBody = $true
    )

    $crlf = [string][char]13 + [string][char]10
    $header = "HTTP/1.1 $StatusCode $StatusText" + $crlf +
              "Content-Type: $ContentType" + $crlf +
              "Content-Length: $($Body.Length)" + $crlf +
              "Connection: close" + $crlf +
              "X-Content-Type-Options: nosniff" + $crlf + $crlf
    $headerBytes = [Text.Encoding]::ASCII.GetBytes($header)
    $Stream.Write($headerBytes, 0, $headerBytes.Length)
    if ($SendBody -and $Body.Length -gt 0) {
        $Stream.Write($Body, 0, $Body.Length)
    }
    $Stream.Flush()
}

$listener = [Net.Sockets.TcpListener]::new($address, $port)
try {
    $listener.Start()
} catch {
    Write-Host "No se ha podido iniciar CalendarIO en $url" -ForegroundColor Red
    Write-Host "Comprueba que el puerto $port esté libre y vuelve a intentarlo."
    Write-Host $_.Exception.Message
    Read-Host "Pulsa Intro para cerrar"
    exit 1
}

Write-Host ""
Write-Host "CalendarIO está funcionando solo en este ordenador." -ForegroundColor Green
Write-Host "Dirección: $url" -ForegroundColor Cyan
Write-Host "El servidor escucha únicamente en 127.0.0.1; no está expuesto a la red."
Write-Host "No cierres esta ventana mientras uses el calendario."
Write-Host "Pulsa Ctrl+C para detenerlo."
Write-Host ""

Start-Process $url

try {
    while ($listener.Server.IsBound) {
        $client = $listener.AcceptTcpClient()
        $stream = $client.GetStream()
        try {
            $reader = [IO.StreamReader]::new($stream, [Text.Encoding]::ASCII, $false, 1024, $true)
            $requestLine = $reader.ReadLine()
            if ([string]::IsNullOrWhiteSpace($requestLine)) {
                $body = [Text.Encoding]::UTF8.GetBytes("400 - Solicitud no válida")
                Send-HttpResponse -Stream $stream -StatusCode 400 -StatusText "Bad Request" -ContentType "text/plain; charset=utf-8" -Body $body
                continue
            }

            while ($true) {
                $headerLine = $reader.ReadLine()
                if ($null -eq $headerLine -or $headerLine -eq "") { break }
            }
            $reader.Dispose()

            $parts = $requestLine.Split(" ")
            if ($parts.Length -lt 2 -or ($parts[0] -ne "GET" -and $parts[0] -ne "HEAD")) {
                $body = [Text.Encoding]::UTF8.GetBytes("405 - Método no permitido")
                Send-HttpResponse -Stream $stream -StatusCode 405 -StatusText "Method Not Allowed" -ContentType "text/plain; charset=utf-8" -Body $body
                continue
            }

            $requestUri = [Uri]::new("http://127.0.0.1" + $parts[1])
            $relativePath = [Uri]::UnescapeDataString($requestUri.AbsolutePath.TrimStart("/"))
            if ([string]::IsNullOrWhiteSpace($relativePath)) {
                $relativePath = "index.html"
            }

            $filePath = [IO.Path]::GetFullPath((Join-Path $root $relativePath))
            if (-not $filePath.StartsWith($rootPrefix, [StringComparison]::OrdinalIgnoreCase)) {
                $body = [Text.Encoding]::UTF8.GetBytes("403 - Acceso denegado")
                Send-HttpResponse -Stream $stream -StatusCode 403 -StatusText "Forbidden" -ContentType "text/plain; charset=utf-8" -Body $body -SendBody ($parts[0] -eq "GET")
            } elseif (Test-Path -LiteralPath $filePath -PathType Leaf) {
                $body = [IO.File]::ReadAllBytes($filePath)
                $extension = [IO.Path]::GetExtension($filePath).ToLowerInvariant()
                $contentType = "application/octet-stream"
                if ($mimeTypes.ContainsKey($extension)) {
                    $contentType = $mimeTypes[$extension]
                }
                Send-HttpResponse -Stream $stream -StatusCode 200 -StatusText "OK" -ContentType $contentType -Body $body -SendBody ($parts[0] -eq "GET")
            } else {
                $body = [Text.Encoding]::UTF8.GetBytes("404 - Archivo no encontrado")
                Send-HttpResponse -Stream $stream -StatusCode 404 -StatusText "Not Found" -ContentType "text/plain; charset=utf-8" -Body $body -SendBody ($parts[0] -eq "GET")
            }
        } catch {
            try {
                $body = [Text.Encoding]::UTF8.GetBytes("500 - Error interno")
                Send-HttpResponse -Stream $stream -StatusCode 500 -StatusText "Internal Server Error" -ContentType "text/plain; charset=utf-8" -Body $body
            } catch {}
        } finally {
            try { $stream.Close() } catch {}
            try { $client.Close() } catch {}
        }
    }
} finally {
    $listener.Stop()
}
