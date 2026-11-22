$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$plan = Get-Content (Join-Path $root 'work/full-edition-plan.json') -Raw | ConvertFrom-Json
$report = Get-Content (Join-Path $root 'data/arcade/collection-0277-report.json') -Raw | ConvertFrom-Json
$output = Join-Path $root 'dist/Neo-Vault-0.1.0-Full-Personal-Windows-x64.zip'
if (Test-Path -LiteralPath $output) { throw 'El paquete ya existe; conserva el resultado antes de volver a generar.' }
if ([IO.DriveInfo]::new('C:\').AvailableFreeSpace -lt ($plan.bytes + 3GB)) { throw 'Espacio libre insuficiente para generar y comprobar el paquete.' }
$stage = Join-Path $root ('work/full-edition-stage-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $stage | Out-Null
Get-ChildItem (Join-Path $root 'dist/win-unpacked') -Force | Copy-Item -Destination $stage -Recurse
$romRoot = [IO.Path]::GetFullPath((Join-Path $root 'ROMS')) + '\'
foreach ($entry in $plan.files) {
  $source = [IO.Path]::GetFullPath($entry.source)
  if (!$source.StartsWith($romRoot, [StringComparison]::OrdinalIgnoreCase) -or $entry.relative -notmatch '^ROMS/[a-zA-Z0-9_./-]+\.(zip|7z|chd)$' -or $entry.relative.Contains('..')) { throw 'Ruta de ROM no permitida.' }
  $item = Get-Item -LiteralPath $source
  if (($item.Attributes -band [IO.FileAttributes]::ReparsePoint) -or $item.Length -ne $entry.bytes) { throw "Archivo modificado: $source" }
}
$games = @($report.accepted | ForEach-Object { @{ id = $_.id; archive = 'ROMS/' + [IO.Path]::GetFileName($_.archive) } })
$manifest = @{ version = $plan.version; games = $games } | ConvertTo-Json -Depth 5
[IO.File]::WriteAllText((Join-Path $stage 'neo-vault-library.json'), $manifest, [Text.UTF8Encoding]::new($false))
@'
NEO-VAULT 0.1.0 - EDICION PERSONAL MAME
Extrae TODO este ZIP en una carpeta y abre neo-vault.exe.
Incluye MAME 0.277 y 5.370 sets y variantes verificados (1.781 juegos principales).
Las ROMS se reconocen automaticamente. No necesitas importarlas individualmente.
Los perfiles y partidas se guardan aparte, en los datos del usuario de Windows.
Las imagenes remotas requieren internet. Las demas consolas son vistas de muestra.
Los archivos originales y sus RAR no se modifican.
Esta copia personal no acredita permisos de redistribucion de los juegos.
Conserva las licencias incluidas. Descomprimir requiere aproximadamente 10 GB libres.
'@ | Set-Content (Join-Path $stage 'LEEME.txt') -Encoding utf8
$stage | Set-Content (Join-Path $root 'work/full-edition-stage-root.txt')
$seven = Join-Path $root 'work/7zip/7z.exe'
Push-Location $stage
try {
  & $seven a -tzip -mx=5 -mmt=2 -bsp0 $output '*' '-xr!ROMS'
  if ($LASTEXITCODE -ne 0) { throw 'Fallo al comprimir la aplicacion.' }
  & python (Join-Path $root 'scripts/append-personal-roms.py') (Join-Path $root 'work/full-edition-plan.json') $output
  if ($LASTEXITCODE -ne 0) { throw 'Fallo al incorporar la coleccion.' }
  & $seven t -bsp0 $output
  if ($LASTEXITCODE -ne 0) { throw 'La comprobacion CRC no paso.' }
} finally { Pop-Location }
$file = Get-Item -LiteralPath $output
$hash = (Get-FileHash -LiteralPath $output -Algorithm SHA256).Hash.ToLowerInvariant()
$installed = (Get-ChildItem $stage -File -Recurse | Measure-Object Length -Sum).Sum + $plan.bytes
@{ fileName = $file.Name; bytes = $file.Length; sha256 = $hash; installedBytes = $installed; format = 'ZIP64'; mameVersion = $plan.version; variants = $games.Count; mainGames = 1781; personalEdition = $true } | ConvertTo-Json | Set-Content (Join-Path $root 'dist/full-release.json') -Encoding utf8
"$hash  $($file.Name)" | Set-Content ($output + '.sha256')
Write-Output "Paquete verificado: $output ($($file.Length) bytes)"
