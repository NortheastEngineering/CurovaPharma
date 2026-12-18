# Run ONCE on the Windows server, in PowerShell as Administrator, from the folder
# that contains the unzipped site files (index.html, assets\, web.config).
#   .\setup-server.ps1
param(
  [string]$SiteName = 'CurovaPharma',
  [string]$Path = 'C:\inetpub\curovapharma',
  [string[]]$Hosts = @('curovapharma.com', 'www.curovapharma.com')
)
$ErrorActionPreference = 'Stop'

Write-Host '1/5 Installing IIS...'
Install-WindowsFeature Web-Server, Web-Static-Content, Web-Default-Doc, Web-Http-Errors, Web-Stat-Compression, Web-Dyn-Compression -IncludeManagementTools | Out-Null

Write-Host '2/5 Installing URL Rewrite module (needed by web.config)...'
if (-not (Test-Path "$env:windir\System32\inetsrv\rewrite.dll")) {
  $msi = Join-Path $env:TEMP 'rewrite_amd64_en-US.msi'
  Invoke-WebRequest 'https://download.microsoft.com/download/1/2/8/128E2E22-C1B9-44A4-BE2A-5859ED1D4592/rewrite_amd64_en-US.msi' -OutFile $msi
  Start-Process msiexec.exe -ArgumentList "/i `"$msi`" /qn" -Wait
}

Write-Host '3/5 Copying site files...'
New-Item -ItemType Directory -Force $Path | Out-Null
robocopy $PSScriptRoot $Path /MIR /XF setup-server.ps1 /NFL /NDL /NJH /NJS | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy failed ($LASTEXITCODE)" }

Write-Host '4/5 Creating IIS site...'
Import-Module WebAdministration
if (Get-Website -Name 'Default Web Site' -ErrorAction SilentlyContinue) { Stop-Website 'Default Web Site' }  # frees port 80
if (Get-Website -Name $SiteName -ErrorAction SilentlyContinue) { Remove-Website $SiteName }
New-Website -Name $SiteName -PhysicalPath $Path -Port 80 -HostHeader $Hosts[0] | Out-Null
foreach ($h in $Hosts[1..($Hosts.Count - 1)]) { New-WebBinding -Name $SiteName -Protocol http -Port 80 -HostHeader $h }

Write-Host '5/5 Opening firewall ports 80 and 443...'
New-NetFirewallRule -DisplayName 'HTTP 80' -Direction Inbound -Protocol TCP -LocalPort 80 -Action Allow -ErrorAction SilentlyContinue | Out-Null
New-NetFirewallRule -DisplayName 'HTTPS 443' -Direction Inbound -Protocol TCP -LocalPort 443 -Action Allow -ErrorAction SilentlyContinue | Out-Null

Write-Host "Done. Test on the server: http://localhost  (add -H 'Host: $($Hosts[0])' if needed)"
