# PowerShell script to create admin user
$body = @{
    username = "admin"
    password = "admin123"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:3000/init-admin" -Method Post -ContentType "application/json" -Body $body
    Write-Host "Admin created successfully!" -ForegroundColor Green
    Write-Host "Username: admin" -ForegroundColor Green
    Write-Host "Password: admin123" -ForegroundColor Green
} catch {
    Write-Host "Error creating admin: $_" -ForegroundColor Red
}

