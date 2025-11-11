# Script de deploiement LIPONEXT pour Windows
Write-Host "Demarrage du deploiement LIPONEXT..." -ForegroundColor Green

# Verifier si Docker est installe
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Host "Docker n'est pas installe. Veuillez l'installer d'abord." -ForegroundColor Red
    Write-Host "Telechargez Docker Desktop: https://www.docker.com/products/docker-desktop"
    exit 1
}

# Verifier si Docker Compose est disponible
if (-not (Get-Command docker-compose -ErrorAction SilentlyContinue)) {
    Write-Host "Docker Compose n'est pas disponible. Veuillez l'installer d'abord." -ForegroundColor Red
    exit 1
}

# Verifier si Docker est en cours d'execution
try {
    docker ps | Out-Null
} catch {
    Write-Host "Docker n'est pas demarre. Veuillez demarrer Docker Desktop." -ForegroundColor Red
    exit 1
}

# Construire l'image Docker
Write-Host "Construction de l'image Docker..." -ForegroundColor Yellow
docker-compose build --no-cache liponext-web

if ($LASTEXITCODE -eq 0) {
    Write-Host "Image construite avec succes!" -ForegroundColor Green
} else {
    Write-Host "Erreur lors de la construction de l'image" -ForegroundColor Red
    exit 1
}

# Arreter les conteneurs existants
Write-Host "Arret des conteneurs existants..." -ForegroundColor Yellow
docker-compose down

# Demarrer le site web
Write-Host "Demarrage du site web..." -ForegroundColor Yellow
docker-compose up -d liponext-web

if ($LASTEXITCODE -eq 0) {
    Write-Host "Site web demarre avec succes!" -ForegroundColor Green
    Write-Host "Site disponible sur: http://localhost" -ForegroundColor Cyan
    Write-Host "Verifier les logs avec: docker-compose logs -f liponext-web" -ForegroundColor Blue
    
    # Ouvrir le navigateur
    Write-Host "Ouverture du navigateur..." -ForegroundColor Yellow
    Start-Process "http://localhost"
} else {
    Write-Host "Erreur lors du demarrage" -ForegroundColor Red
    exit 1
}

# Afficher le statut
Write-Host "Statut des conteneurs:" -ForegroundColor Cyan
docker-compose ps

Write-Host "Deploiement termine! Votre site LIPONEXT est maintenant en ligne!" -ForegroundColor Green