# PowerShell script to help fix database connection issues

Write-Host "🔍 Checking your .env file..." -ForegroundColor Cyan

$envFile = ".env.local"
if (-not (Test-Path $envFile)) {
    $envFile = ".env"
}

if (-not (Test-Path $envFile)) {
    Write-Host "❌ No .env or .env.local file found!" -ForegroundColor Red
    Write-Host "   Please create one with your DATABASE_URL" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Found $envFile" -ForegroundColor Green

# Read the file
$content = Get-Content $envFile -Raw

# Check DATABASE_URL
if ($content -match 'DATABASE_URL="([^"]+)"') {
    $dbUrl = $matches[1]
    Write-Host ""
    Write-Host "DATABASE_URL found:" -ForegroundColor Cyan
    if ($dbUrl -match '-pooler') {
        Write-Host "   Uses pooler (correct for regular connections)" -ForegroundColor Green
    } else {
        Write-Host "   Does NOT use pooler" -ForegroundColor Yellow
        Write-Host "      For Neon, DATABASE_URL should end with -pooler" -ForegroundColor Yellow
    }
} else {
    Write-Host ""
    Write-Host "DATABASE_URL not found!" -ForegroundColor Red
}

# Check DIRECT_URL
if ($content -match 'DIRECT_URL="([^"]+)"') {
    $directUrl = $matches[1]
    Write-Host ""
    Write-Host "DIRECT_URL found:" -ForegroundColor Cyan
    if ($directUrl -match '-pooler') {
        Write-Host "   Uses pooler (should NOT have -pooler)" -ForegroundColor Red
        Write-Host "      DIRECT_URL should be the direct connection (no -pooler)" -ForegroundColor Yellow
    } else {
        Write-Host "   Does NOT use pooler (correct for migrations)" -ForegroundColor Green
    }
    
    # Extract endpoint
    if ($directUrl -match '@([^/]+)') {
        $endpoint = $matches[1]
        Write-Host "   Endpoint: $endpoint" -ForegroundColor Gray
    }
} else {
    Write-Host ""
    Write-Host "DIRECT_URL not found (optional)" -ForegroundColor Yellow
    Write-Host "   If db:push fails, you can:" -ForegroundColor Yellow
    Write-Host "   1. Add DIRECT_URL with direct connection from Neon" -ForegroundColor Yellow
    Write-Host "   2. Or comment it out to use DATABASE_URL for everything" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Quick Fix Options:" -ForegroundColor Cyan
Write-Host "   1. If db:push fails, temporarily comment out DIRECT_URL" -ForegroundColor White
Write-Host "   2. Get fresh connection strings from Neon dashboard" -ForegroundColor White
Write-Host "   3. Make sure database is active (not paused) in Neon" -ForegroundColor White
Write-Host ""
Write-Host "See QUICK_FIX.md for detailed instructions" -ForegroundColor Cyan

