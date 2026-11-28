# PowerShell Script to Start the Entire PS004 Hospitality System
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "   PS004 – Multi-Property Hospitality Management System   " -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan

$backendPath = "$PSScriptRoot\backend"
$frontendPath = "$PSScriptRoot\frontend"
$mvnCmd = if (Get-Command mvn -ErrorAction SilentlyContinue) { "mvn" } elseif (Test-Path "C:\tools\apache-maven-3.9.9\bin\mvn.cmd") { "C:\tools\apache-maven-3.9.9\bin\mvn.cmd" } else { throw "Maven not found!" }

Write-Host "`n1. Starting Eureka Discovery Registry (Port 8761)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath\eureka-server'; & '$mvnCmd' spring-boot:run"
Start-Sleep -Seconds 12

Write-Host "2. Starting Spring Cloud API Gateway (Port 8080)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath\api-gateway'; & '$mvnCmd' spring-boot:run"
Start-Sleep -Seconds 6

Write-Host "3. Starting Auth Service (Port 8081)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath\auth-service'; & '$mvnCmd' spring-boot:run"

Write-Host "4. Starting Property Service (Port 8082)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath\property-service'; & '$mvnCmd' spring-boot:run"

Write-Host "5. Starting Room Service (Port 8083)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath\room-service'; & '$mvnCmd' spring-boot:run"

Write-Host "6. Starting Reservation Service (Port 8084)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath\reservation-service'; & '$mvnCmd' spring-boot:run"

Write-Host "7. Starting Payment Service (Port 8085)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath\payment-service'; & '$mvnCmd' spring-boot:run"

Write-Host "8. Starting Notification Service (Port 8086)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath\notification-service'; & '$mvnCmd' spring-boot:run"

Write-Host "9. Starting React Vite Frontend (Port 5173)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; npm run dev"

Write-Host "`nAll 8 Microservices and the React Frontend are launching!" -ForegroundColor Green
Write-Host "Eureka Registry:  http://localhost:8761" -ForegroundColor White
Write-Host "API Gateway:      http://localhost:8080" -ForegroundColor White
Write-Host "Web Application:  http://localhost:5173" -ForegroundColor White
