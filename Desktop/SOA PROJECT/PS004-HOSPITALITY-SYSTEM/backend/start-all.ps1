
$services = @(
    "eureka-server",
    "auth-service",
    "property-service",
    "room-service",
    "reservation-service",
    "payment-service",
    "notification-service",
    "api-gateway"
)

$backend = $PSScriptRoot

foreach ($service in $services) {
    $path = Join-Path $backend $service

    Start-Process powershell.exe -ArgumentList `
        "-NoExit", "-Command", "Set-Location '$path'; mvn spring-boot:run"

    Start-Sleep -Seconds 3
}

Write-Host "All service startup commands have been launched."
