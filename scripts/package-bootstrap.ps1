param([string]$PayloadPath)
$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$metadata = Get-Content (Join-Path $root 'package.json') -Raw | ConvertFrom-Json
$version = $metadata.version
if ($version -notmatch '^[0-9A-Za-z.-]+$') { throw 'Version no valida.' }
$compiler = Join-Path $env:WINDIR 'Microsoft.NET/Framework64/v4.0.30319/csc.exe'
if (!(Test-Path -LiteralPath $compiler)) { throw 'Se requiere el compilador .NET Framework de Windows x64.' }
$tool = Join-Path $root 'work/7zip/7z.exe'
$toolDll = Join-Path $root 'work/7zip/7z.dll'
if (!(Test-Path $tool) -or !(Test-Path $toolDll)) {
  $downloadRoot = Join-Path $root 'work/7zip-download'
  New-Item -ItemType Directory -Force -Path $downloadRoot,(Join-Path $root 'work/7zip') | Out-Null
  $sevenArchive = Join-Path $downloadRoot '7z2606-x64.exe'
  Invoke-WebRequest -Uri 'https://github.com/ip7z/7zip/releases/download/26.06/7z2606-x64.exe' -OutFile $sevenArchive -TimeoutSec 180
  & tar -xf $sevenArchive -C (Join-Path $root 'work/7zip') 7z.exe 7z.dll License.txt
  if ($LASTEXITCODE -ne 0) { throw 'No se pudo preparar 7-Zip oficial.' }
}
Copy-Item -LiteralPath (Join-Path $root 'work/7zip/License.txt') -Destination (Join-Path $root 'dist/win-unpacked/licenses/7-Zip.txt') -Force
if (!$PayloadPath) {
  $PayloadPath = Join-Path $root ('work/release-payload-' + [guid]::NewGuid().ToString('N') + '.7z')
  Push-Location (Join-Path $root 'dist/win-unpacked')
  try { & $tool a -t7z -mx=7 -mmt=2 -bsp0 $PayloadPath '.\*'; if ($LASTEXITCODE -ne 0) { throw 'No se pudo comprimir el programa.' } }
  finally { Pop-Location }
}
$PayloadPath = [IO.Path]::GetFullPath($PayloadPath)
$hash = (Get-FileHash -LiteralPath $PayloadPath -Algorithm SHA256).Hash.ToLowerInvariant()
$source = Get-Content (Join-Path $root 'build/bootstrap.cs') -Raw
$source = $source.Replace('__VERSION__',$version).Replace('__PAYLOAD_HASH__',$hash)
$generated = Join-Path $root 'work/bootstrap-release.cs'
[IO.File]::WriteAllText($generated,$source,[Text.UTF8Encoding]::new($false))
$output = Join-Path $root "dist/Neo-Vault-$version-Windows-x64.exe"
$icon = Join-Path $root 'build/icon.ico'
$logo = Join-Path $root 'resources/icon.png'
& $compiler /nologo /target:winexe /platform:x64 /optimize+ "/out:$output" "/win32icon:$icon" /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /reference:System.Core.dll "/resource:$PayloadPath,Payload" "/resource:$tool,SevenZip" "/resource:$toolDll,SevenZipDll" "/resource:$logo,Brand" "/resource:$icon,BrandIcon" $generated
if ($LASTEXITCODE -ne 0 -or !(Test-Path $output)) { throw 'No se pudo generar el ejecutable.' }
$release = @{ version=$version; architecture='x64'; format='self-extracting'; bytes=(Get-Item $output).Length; sha256=(Get-FileHash $output -Algorithm SHA256).Hash.ToLowerInvariant(); mame='0.277'; romsIncluded=$false }
[IO.File]::WriteAllText((Join-Path $root 'dist/release.json'),($release | ConvertTo-Json),[Text.UTF8Encoding]::new($false))
Write-Output ($release | ConvertTo-Json -Compress)
