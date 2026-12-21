param(
    [Parameter(Mandatory = $true)]
    [ValidatePattern('^[0-9a-fA-F-]{36}$')]
    [string]$SubscriptionId,
    [ValidatePattern('^[a-zA-Z0-9-]+$')]
    [string]$ResourceGroup = 'rg-lisan-alqari',
    [ValidatePattern('^[a-zA-Z0-9-]+$')]
    [string]$AppName = 'lisan-alqari'
)

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
if (-not (Get-Command az -ErrorAction SilentlyContinue)) {
    throw 'Azure CLI is required. Install it from https://learn.microsoft.com/cli/azure/install-azure-cli, then sign in to the intended subscription.'
}
$accountJson = az account show --subscription $SubscriptionId --output json
if ($LASTEXITCODE -ne 0) { throw 'No authorized Azure subscription was found. Run az login for the intended account. No resources were changed.' }
$account = $accountJson | ConvertFrom-Json
if ($account.id -ne $SubscriptionId) { throw 'The returned subscription does not match the requested subscription. No resources were changed.' }

$appRoot = Split-Path $PSScriptRoot -Parent
$npm = 'npm'
$npx = 'npx'
if ($env:OS -eq 'Windows_NT') { $npm = 'npm.cmd'; $npx = 'npx.cmd' }
Push-Location $appRoot
try {
    & $npm test
    if ($LASTEXITCODE -ne 0) { throw 'Curriculum checks failed. Nothing was deployed.' }
    & $npm run lint
    if ($LASTEXITCODE -ne 0) { throw 'Lint failed. Nothing was deployed.' }
    & $npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Build failed. Nothing was deployed.' }

    $exists = az group exists --subscription $SubscriptionId --name $ResourceGroup --output tsv
    if ($LASTEXITCODE -ne 0) { throw 'Cannot inspect the intended resource group. Verify access before retrying.' }
    if ($exists -eq 'false') {
        az group create --subscription $SubscriptionId --name $ResourceGroup --location westeurope --tags application=lisan-al-qari --output none
        if ($LASTEXITCODE -ne 0) { throw 'Could not create the separate Lisan resource group.' }
    } elseif ($exists -eq 'true') {
        $tag = az group show --subscription $SubscriptionId --name $ResourceGroup --query tags.application --output tsv
        if ($LASTEXITCODE -ne 0 -or $tag -ne 'lisan-al-qari') { throw 'The existing resource group is not tagged application=lisan-al-qari. Refusing to modify it.' }
        $others = az resource list --subscription $SubscriptionId --resource-group $ResourceGroup --query "[?type!='Microsoft.Web/staticSites' || name!='$AppName'].id" --output tsv
        if ($LASTEXITCODE -ne 0) { throw 'Cannot inspect resource-group contents. No site was changed.' }
        if (-not [string]::IsNullOrWhiteSpace(($others -join "`n"))) { throw 'The group contains unrelated resources. Refusing to modify it.' }
    } else { throw 'Unexpected resource-group status. No site was changed.' }

    $count = az staticwebapp list --subscription $SubscriptionId --resource-group $ResourceGroup --query "[?name=='$AppName'] | length(@)" --output tsv
    if ($LASTEXITCODE -ne 0) { throw 'Cannot inspect the separate Lisan site.' }
    if ($count -eq '0') {
        az staticwebapp create --subscription $SubscriptionId --name $AppName --resource-group $ResourceGroup --location westeurope --sku Free --tags application=lisan-al-qari --output none
        if ($LASTEXITCODE -ne 0) { throw "Site creation failed. The separate group '$ResourceGroup' may already exist; inspect it before retrying." }
    } elseif ($count -eq '1') {
        $siteJson = az staticwebapp show --subscription $SubscriptionId --name $AppName --resource-group $ResourceGroup --output json
        if ($LASTEXITCODE -ne 0) { throw 'Cannot inspect existing Lisan site ownership and plan.' }
        $site = $siteJson | ConvertFrom-Json
        if ($site.tags.application -ne 'lisan-al-qari' -or $site.sku.name -ne 'Free') { throw 'Existing site does not match Lisan ownership and Free plan. No plan or content was changed.' }
    } else { throw 'Unexpected site count. No site was changed.' }

    $token = az staticwebapp secrets list --subscription $SubscriptionId --name $AppName --resource-group $ResourceGroup --query properties.apiKey --output tsv
    if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($token)) { throw 'Cannot obtain the Lisan deployment token. The resource may exist, but publication is not confirmed.' }
    $previous = [Environment]::GetEnvironmentVariable('SWA_CLI_DEPLOYMENT_TOKEN')
    try {
        $env:SWA_CLI_DEPLOYMENT_TOKEN = $token.Trim()
        & $npx --yes '@azure/static-web-apps-cli@2.1.0' deploy '.\dist' --env production
        if ($LASTEXITCODE -ne 0) { throw 'Upload failed or could not be confirmed. Inspect the Azure site before retrying.' }
    } finally {
        [Environment]::SetEnvironmentVariable('SWA_CLI_DEPLOYMENT_TOKEN', $previous)
        $token = $null
    }
    $hostname = az staticwebapp show --subscription $SubscriptionId --name $AppName --resource-group $ResourceGroup --query defaultHostname --output tsv
    if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($hostname)) { throw 'Upload returned, but the site hostname could not be verified. Inspect Azure before retrying.' }
    $url = "https://$($hostname.Trim())"
    $response = Invoke-WebRequest -UseBasicParsing -Uri $url
    if ($response.StatusCode -ne 200 -or $response.Content -notmatch 'data-app="lisan-al-qari"') { throw "Publication is unconfirmed: $url does not return the Lisan app marker." }
    Write-Output "Published and verified Lisan Al-Qari: $url"
} finally { Pop-Location }
