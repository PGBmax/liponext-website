# 🚀 LIPONEXT - Déploiement Docker

## 📋 Prérequis

### Windows
1. **Docker Desktop** - [Télécharger ici](https://www.docker.com/products/docker-desktop)
2. **Git** (optionnel) - [Télécharger ici](https://git-scm.com/)

### Vérification
```powershell
# Vérifier Docker
docker --version
docker-compose --version

# Vérifier que Docker est démarré
docker ps
```

## 🚀 Déploiement Rapide

### Option 1: Script Automatique (Recommandé)
```powershell
# Dans PowerShell, naviguez vers le dossier du projet
cd E:\liponext\Workspace

# Exécutez le script de déploiement
.\deploy.ps1
```

### Option 2: Commandes Manuelles
```powershell
# 1. Construire l'image Docker
docker-compose build --no-cache liponext-web

# 2. Démarrer le site
docker-compose up -d liponext-web

# 3. Vérifier que ça fonctionne
docker-compose ps
```

## 🌐 Accès au Site

Une fois déployé, votre site LIPONEXT sera accessible sur:
- **Local**: http://localhost
- **Réseau local**: http://[votre-ip-locale]

## 📊 Gestion du Conteneur

### Voir les logs
```powershell
docker-compose logs -f liponext-web
```

### Redémarrer le site
```powershell
docker-compose restart liponext-web
```

### Arrêter le site
```powershell
docker-compose down
```

### Mettre à jour le site
```powershell
# 1. Arrêter
docker-compose down

# 2. Reconstruire avec les nouveaux changements
docker-compose build --no-cache liponext-web

# 3. Redémarrer
docker-compose up -d liponext-web
```

## 🌍 Hébergement sur Internet

### Option 1: Hébergement Cloud (Recommandé)

#### **Railway** (Gratuit + Facile)
1. Compte sur [Railway.app](https://railway.app)
2. Connectez votre GitHub
3. Déployez directement depuis le repo

#### **Vercel** (Gratuit pour React)
1. Compte sur [Vercel.com](https://vercel.com)
2. `npm install -g vercel`
3. `vercel --prod`

#### **Netlify** (Gratuit)
1. Compte sur [Netlify.com](https://netlify.com)
2. Glissez-déposez le dossier `dist/`

### Option 2: Serveur Personnel

#### **Avec votre IP publique:**
1. **Configurez votre routeur** pour rediriger le port 80
2. **Trouvez votre IP publique**: `curl ifconfig.me`
3. **Votre site sera sur**: `http://[votre-ip-publique]`

#### **Avec un nom de domaine:**
1. Achetez un domaine (ex: Namecheap, Gandi)
2. Configurez les DNS pour pointer vers votre IP
3. Modifiez `docker-compose.yml`:
```yaml
labels:
  - "traefik.http.routers.liponext.rule=Host(`votre-domaine.com`)"
```

## 🔧 Configuration Avancée

### Variables d'environnement
Créez un fichier `.env`:
```env
# Production
NODE_ENV=production

# Domaine (si applicable)
DOMAIN_NAME=votre-domaine.com

# SSL (si configuré)
SSL_EMAIL=votre-email@domain.com
```

### HTTPS avec Let's Encrypt
```yaml
# Ajoutez à docker-compose.yml
traefik:
  image: traefik:v2.9
  command:
    - "--certificatesresolvers.myresolver.acme.tlschallenge=true"
    - "--certificatesresolvers.myresolver.acme.email=votre-email@domain.com"
```

## 🚨 Dépannage

### Le site ne se lance pas
```powershell
# Vérifiez les logs
docker-compose logs liponext-web

# Vérifiez que Docker fonctionne
docker ps

# Redémarrez Docker Desktop
```

### Port 80 déjà utilisé
```yaml
# Dans docker-compose.yml, changez le port
ports:
  - "8080:80"  # Utilisez le port 8080 à la place
```

### Problèmes de build
```powershell
# Nettoyez tout
docker system prune -a

# Reconstruisez
docker-compose build --no-cache --pull
```

## 📈 Performance

### Optimisations incluses:
- ✅ **Compression Gzip** pour tous les assets
- ✅ **Cache HTTP** pour les fichiers statiques
- ✅ **Minification** CSS/JS automatique
- ✅ **Images optimisées** WebP
- ✅ **Headers de sécurité**

### Métriques:
```powershell
# Vérifier l'utilisation des ressources
docker stats liponext-website
```

## 🔒 Sécurité

### Headers de sécurité configurés:
- ✅ X-Frame-Options
- ✅ X-XSS-Protection  
- ✅ X-Content-Type-Options
- ✅ Content-Security-Policy
- ✅ Referrer-Policy

### Pour la production:
1. **Changez les mots de passe** dans docker-compose.yml
2. **Activez HTTPS** avec Let's Encrypt
3. **Configurez un firewall**
4. **Activez les sauvegardes automatiques**

## 📞 Support

En cas de problème:
1. Vérifiez les logs: `docker-compose logs -f`
2. Vérifiez la documentation Docker
3. Redémarrez Docker Desktop

---

🎉 **Votre site LIPONEXT est maintenant hébergé et accessible sur internet !**