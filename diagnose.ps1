# Diagnostic script for TrustOS-FinTwin API issues (Windows PowerShell)

Write-Host "🔍 TrustOS-FinTwin Diagnostic Check" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

# Check 1: Is FastAPI backend running?
Write-Host "1️⃣  Checking FastAPI backend..." -ForegroundColor Yellow
try {
    $health = Invoke-WebRequest -Uri "http://localhost:8000/health" -TimeoutSec 2 -ErrorAction Stop
    Write-Host "✅ FastAPI backend is running on http://localhost:8000" -ForegroundColor Green
    Write-Host "   Response: $(($health.Content | ConvertFrom-Json | ConvertTo-Json -Compress))"
} catch {
    Write-Host "❌ FastAPI backend is NOT running on http://localhost:8000" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "   FIX: Start the backend with:" -ForegroundColor Yellow
    Write-Host "   cd ml-api; uvicorn main.py:app --reload --port 8000" -ForegroundColor Yellow
}
Write-Host ""

# Check 2: Model files exist?
Write-Host "2️⃣  Checking ML model files..." -ForegroundColor Yellow
$modelPath = "ml-api/model.pkl"
$scalerPath = "ml-api/scaler.pkl"

if (Test-Path $modelPath) {
    $size = "{0:N2} MB" -f ((Get-Item $modelPath).Length / 1MB)
    Write-Host "✅ model.pkl exists ($size)" -ForegroundColor Green
} else {
    Write-Host "❌ model.pkl NOT found at $modelPath" -ForegroundColor Red
}

if (Test-Path $scalerPath) {
    $size = "{0:N2} KB" -f ((Get-Item $scalerPath).Length / 1KB)
    Write-Host "✅ scaler.pkl exists ($size)" -ForegroundColor Green
} else {
    Write-Host "❌ scaler.pkl NOT found at $scalerPath" -ForegroundColor Red
}
Write-Host ""

# Check 3: Is Next.js frontend running?
Write-Host "3️⃣  Checking Next.js frontend..." -ForegroundColor Yellow
try {
    $frontend = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 2 -ErrorAction Stop
    Write-Host "✅ Next.js frontend is running on http://localhost:3000" -ForegroundColor Green
} catch {
    Write-Host "❌ Next.js frontend is NOT running on http://localhost:3000" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "   FIX: Start the frontend with: npm run dev" -ForegroundColor Yellow
}
Write-Host ""

# Check 4: Test API call
Write-Host "4️⃣  Testing API call to /api/predict..." -ForegroundColor Yellow
try {
    $body = @{
        employed = 1
        bank_balance = 15000
        annual_salary = 75000
    } | ConvertTo-Json
    
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/predict" `
        -Method POST `
        -Headers @{ "Content-Type" = "application/json" } `
        -Body $body `
        -TimeoutSec 5 -ErrorAction Stop
    
    $data = $response.Content | ConvertFrom-Json
    if ($data.error) {
        Write-Host "⚠️  Error in response:" -ForegroundColor Yellow
        Write-Host ($data | ConvertTo-Json) -ForegroundColor Yellow
    } else {
        Write-Host "✅ API response received successfully:" -ForegroundColor Green
        Write-Host ($data | ConvertTo-Json) -ForegroundColor Green
    }
} catch {
    Write-Host "❌ API call failed:" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "📋 Diagnostic Complete" -ForegroundColor Cyan
