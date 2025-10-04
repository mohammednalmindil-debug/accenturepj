# PowerShell script to build and deploy the Catalyst app to Google Cloud Platform
# This script handles the FinCoach app build and deployment process

Write-Host "Starting Catalyst App Deployment Process..." -ForegroundColor Green

# Check if gcloud is installed
try {
    $gcloudVersion = gcloud version --format="value(Google Cloud SDK)" 2>$null
    if ($LASTEXITCODE -ne 0) {
        throw "gcloud not found"
    }
    Write-Host "Google Cloud SDK version: $gcloudVersion" -ForegroundColor Cyan
} catch {
    Write-Host "Error: Google Cloud SDK (gcloud) is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Google Cloud SDK from: https://cloud.google.com/sdk/docs/install" -ForegroundColor Yellow
    exit 1
}

# Check if we're in the correct directory
if (-not (Test-Path "app.yaml")) {
    Write-Host "Error: app.yaml not found. Please run this script from the catalyst-app directory." -ForegroundColor Red
    exit 1
}

# Check if we're logged in to gcloud
try {
    $currentAccount = gcloud config get-value account 2>$null
    if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrEmpty($currentAccount)) {
        throw "Not logged in"
    }
    Write-Host "Current gcloud account: $currentAccount" -ForegroundColor Cyan
} catch {
    Write-Host "Error: Not logged in to gcloud. Please run 'gcloud auth login'" -ForegroundColor Red
    exit 1
}

# Set the project
$projectId = "webapp-fintech-aichatbot"
Write-Host "Setting project to: $projectId" -ForegroundColor Cyan
gcloud config set project $projectId

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to set project" -ForegroundColor Red
    exit 1
}

# Build the FinCoach app first
Write-Host "Building FinCoach app..." -ForegroundColor Yellow
Set-Location "fincoach-Accenture-master"
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: FinCoach build failed" -ForegroundColor Red
    Set-Location ".."
    exit 1
}

Write-Host "FinCoach build completed successfully" -ForegroundColor Green

# Copy assets to public directory
Write-Host "Copying assets to public directory..." -ForegroundColor Yellow
Set-Location ".."

# Copy assets to root public/assets
if (Test-Path "public\assets") {
    Remove-Item "public\assets" -Recurse -Force
}
xcopy "fincoach-Accenture-master\dist\assets\*" "public\assets\" /E /Y

# Copy HTML files
xcopy "fincoach-Accenture-master\dist\*.html" "public\fincoach-Accenture-master\" /Y

# Copy _expo static files
xcopy "fincoach-Accenture-master\dist\_expo\*" "public\fincoach-Accenture-master\_expo\" /E /Y

Write-Host "Assets copied successfully" -ForegroundColor Green

# Build Next.js app
Write-Host "Building Next.js app..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Next.js build failed" -ForegroundColor Red
    exit 1
}

Write-Host "Next.js build completed successfully" -ForegroundColor Green

# Deploy to App Engine
Write-Host "Deploying to Google App Engine..." -ForegroundColor Yellow
gcloud app deploy --quiet

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Deployment failed" -ForegroundColor Red
    exit 1
}

Write-Host "Deployment completed successfully!" -ForegroundColor Green
Write-Host "Your app is available at: https://webapp-fintech-aichatbot.uc.r.appspot.com" -ForegroundColor Cyan

# Open the deployed app
Write-Host "Opening deployed app in browser..." -ForegroundColor Yellow
gcloud app browse