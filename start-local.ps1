# Alternative sans Docker - Serveur local avec Node.js
# Ce script demarre un serveur local pour heberger le site

Write-Host "=== LIPONEXT - Serveur Local ===" -ForegroundColor Green
Write-Host "Alternative sans Docker pour heberger votre site" -ForegroundColor Yellow

# Verifier si Node.js est installe
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "Node.js n'est pas installe!" -ForegroundColor Red
    Write-Host "Telechargez Node.js: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Construire le projet
Write-Host "Construction du projet React..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "Construction reussie!" -ForegroundColor Green
} else {
    Write-Host "Erreur lors de la construction" -ForegroundColor Red
    exit 1
}

# Installer serve si pas present
Write-Host "Installation du serveur HTTP..." -ForegroundColor Yellow
npm install -g serve

# Demarrer le serveur
Write-Host "Demarrage du serveur sur http://localhost:3000..." -ForegroundColor Green
Write-Host "Pour arreter le serveur, appuyez sur Ctrl+C" -ForegroundColor Yellow
Write-Host "=========================" -ForegroundColor Green

# Ouvrir le navigateur
Start-Process "http://localhost:3000"

# Demarrer le serveur (bloquant)
serve -s dist -p 3000