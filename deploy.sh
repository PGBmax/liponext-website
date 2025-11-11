#!/bin/bash

# Script de déploiement LIPONEXT
echo "🚀 Démarrage du déploiement LIPONEXT..."

# Vérifier si Docker est installé
if ! command -v docker &> /dev/null; then
    echo "❌ Docker n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

# Vérifier si Docker Compose est installé
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

# Construire l'image Docker
echo "🔨 Construction de l'image Docker..."
docker-compose build --no-cache liponext-web

if [ $? -eq 0 ]; then
    echo "✅ Image construite avec succès!"
else
    echo "❌ Erreur lors de la construction de l'image"
    exit 1
fi

# Arrêter les conteneurs existants
echo "🛑 Arrêt des conteneurs existants..."
docker-compose down

# Démarrer le site web
echo "🚀 Démarrage du site web..."
docker-compose up -d liponext-web

if [ $? -eq 0 ]; then
    echo "✅ Site web démarré avec succès!"
    echo "🌐 Site disponible sur: http://localhost"
    echo "📊 Vérifier les logs avec: docker-compose logs -f liponext-web"
else
    echo "❌ Erreur lors du démarrage"
    exit 1
fi

# Afficher le statut
echo "📋 Statut des conteneurs:"
docker-compose ps