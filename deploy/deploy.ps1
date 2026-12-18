# Build the site and publish it to the IIS folder.
# Run from the project root:  .\deploy\deploy.ps1 -Target 'C:\inetpub\curovapharma'
param([string]$Target = 'C:\inetpub\curovapharma')

$ErrorActionPreference = 'Stop'
npm ci
npm run build

New-Item -ItemType Directory -Force $Target | Out-Null
# /MIR mirrors dist -> target (removes stale files). Exit codes < 8 mean success.
robocopy dist $Target /MIR /NFL /NDL /NJH /NJS
if ($LASTEXITCODE -ge 8) { throw "robocopy failed ($LASTEXITCODE)" }
Write-Host "Deployed to $Target"
