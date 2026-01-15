# Test the API endpoints

# Test 1: Check server is running
Write-Host "`n=== Testing Server Health ===" -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/" -Method GET
    Write-Host "✅ Server is running" -ForegroundColor Green
    $response | ConvertTo-Json
} catch {
    Write-Host "❌ Server is not running" -ForegroundColor Red
    Write-Host $_.Exception.Message
}

# Test 2: Test Register Endpoint
Write-Host "`n=== Testing Register Endpoint ===" -ForegroundColor Cyan
try {
    $body = @{
        fullName = "Test User"
        email = "test@example.com"
        password = "test123"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -Body $body -ContentType "application/json"
    Write-Host "✅ Register endpoint working" -ForegroundColor Green
    $response | ConvertTo-Json
} catch {
    Write-Host "❌ Register endpoint failed" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)"
    if ($_.ErrorDetails.Message) {
        Write-Host "Details: $($_.ErrorDetails.Message)"
    }
}

Write-Host "`n=== Test Complete ===" -ForegroundColor Cyan
