# Launch the full VentureSeed stack locally
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

function Start-VentureSeedJar([string]$Name, [string]$Path) {
    Write-Host "Starting $Name"
    Start-Process -FilePath "java" -ArgumentList "-jar", $Path -WorkingDirectory $root
}

Get-Service -Name mysql* -ErrorAction SilentlyContinue | Where-Object Status -ne Running | Start-Service

Start-VentureSeedJar "Eureka" (Join-Path $root "backend\eureka-server\target\eureka-server-1.0.0.jar")
Start-Sleep -Seconds 8
Start-VentureSeedJar "API Gateway" (Join-Path $root "backend\api-gateway\target\api-gateway-1.0.0.jar")
Start-VentureSeedJar "Auth" (Join-Path $root "backend\auth-service\target\auth-service-1.0.0.jar")
Start-VentureSeedJar "Campaign" (Join-Path $root "backend\campaign-service\target\campaign-service-1.0.0.jar")
Start-VentureSeedJar "Contribution" (Join-Path $root "backend\contribution-service\target\contribution-service-1.0.0.jar")
Start-VentureSeedJar "Payment" (Join-Path $root "backend\payment-service\target\payment-service-1.0.0.jar")

Write-Host "Starting frontend preview"
Start-Process -FilePath "npm" -ArgumentList "run", "preview" -WorkingDirectory (Join-Path $root "frontend")
