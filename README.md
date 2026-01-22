# 🏢 Application CRUD de Gestion des Clients

Une application full-stack dockerisée pour gérer les clients avec les opérations Créer, Lire, Mettre à jour et Supprimer.

## 👥 Membres de l'Équipe

- **Lorrain Tchakoumi**
- **Hornela Nawessi**

## 📋 Description du Projet

Ce projet est une mini-application CRUD développée dans le cadre du TP Docker. Elle permet aux utilisateurs de gérer les informations des clients incluant le nom, l'email, le numéro de téléphone et les détails de l'entreprise. L'application démontre les pratiques modernes de développement web avec la conteneurisation utilisant Docker.

## 🏗️ Architecture

```
┌─────────────────┐
│ Navigateur Web  │
│  (Port 3000)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Frontend React  │
│  (Port 3000)    │
└────────┬────────┘
         │ API HTTP
         ▼
┌─────────────────┐
│ Backend Express │
│  (Port 5000)    │
└────────┬────────┘
         │ Mongoose
         ▼
┌─────────────────┐      ┌──────────────────┐
│    MongoDB      │◄─────┤ MongoDB Compass  │
│  (Port 27018)   │      │   (Externe)      │
└─────────────────┘      └──────────────────┘
```

### Stack Technologique

- **Frontend** : React 18 avec hooks modernes et composants fonctionnels
- **Backend** : Node.js avec API REST Express.js
- **Base de données** : MongoDB 7
- **Conteneurisation** : Docker & Docker Compose
- **Développement** : Rechargement à chaud avec bind mounts (nodemon pour le backend, serveur de développement React pour le frontend)

## 📁 Structure du Projet

```
tp-docker/
├── frontend/                 # Application React
│   ├── src/
│   │   ├── components/      # Composants React
│   │   │   ├── ClientForm.jsx
│   │   │   ├── ClientForm.css
│   │   │   ├── ClientList.jsx
│   │   │   └── ClientList.css
│   │   ├── services/        # Couche de service API
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   └── package.json
├── backend/                  # API Express
│   ├── src/
│   │   ├── models/          # Modèles Mongoose
│   │   │   └── Client.js
│   │   ├── routes/          # Routes API
│   │   │   └── clients.js
│   │   └── server.js        # Point d'entrée du serveur
│   └── package.json
├── docker/
│   ├── frontend/
│   │   └── Dockerfile
│   └── backend/
│       └── Dockerfile
├── docker-compose.yml
└── README.md
```

## 🚀 Prérequis

Avant d'exécuter cette application, assurez-vous d'avoir installé :

- **Docker** (version 20.10 ou supérieure)
- **Docker Compose** (version 2.0 ou supérieure)
- **MongoDB Compass** (optionnel, pour la visualisation de la base de données)

## 📦 Installation et Configuration

### 1. Cloner le Dépôt

```bash
git clone <url-du-dépôt>
cd tp-docker
```

### 2. Démarrer l'Application

Lancez tous les services avec Docker Compose :

```bash
docker compose up -d
```

Cette commande va :
- Construire les images Docker du frontend et du backend
- Démarrer les conteneurs MongoDB, backend et frontend
- Créer un réseau partagé pour la communication inter-conteneurs
- Configurer les bind mounts pour le rechargement à chaud du code

### 3. Vérifier que les Services Fonctionnent

```bash
docker compose ps
```

Vous devriez voir trois conteneurs en cours d'exécution :
- `client-management-mongodb`
- `client-management-backend`
- `client-management-frontend`

### 4. Accéder à l'Application

- **Frontend** : Ouvrez votre navigateur et accédez à [http://localhost:3000](http://localhost:3000)
- **API Backend** : [http://localhost:5000/api/clients](http://localhost:5000/api/clients)
- **Health Check** : [http://localhost:5000/api/health](http://localhost:5000/api/health)

## 🗄️ Connexion MongoDB Compass

Pour visualiser et gérer la base de données avec MongoDB Compass :

1. Ouvrez MongoDB Compass
2. Utilisez la chaîne de connexion suivante :
   ```
   mongodb://localhost:27018/clientsdb
   ```
3. Cliquez sur "Connecter"
4. Naviguez vers la base de données `clientsdb` et la collection `clients`

## 🔌 Ports Utilisés

| Service  | Port  | Description                    |
|----------|-------|--------------------------------|
| Frontend | 3000  | Serveur de développement React |
| Backend  | 5000  | API REST Express               |
| MongoDB  | 27018 | Base de données (externe)      |

## ✨ Fonctionnalités

### Opérations CRUD

- ✅ **Créer** : Ajouter de nouveaux clients avec nom, email, téléphone et entreprise
- ✅ **Lire** : Voir tous les clients dans une belle mise en page en cartes
- ✅ **Mettre à jour** : Modifier les informations des clients (backend uniquement - API prête)
- ✅ **Supprimer** : Retirer des clients de la base de données

### Fonctionnalités Supplémentaires

- Validation de formulaire avec messages d'erreur
- Validation de l'unicité de l'email
- Design responsive
- Mises à jour en temps réel
- Notifications de succès/erreur
- Affichage du nombre de clients
- Formatage des dates pour les clients créés

## 🛠️ Développement

### Rechargement à Chaud / Développement en Direct

Grâce aux bind mounts configurés dans `docker-compose.yml`, vous pouvez modifier le code sans reconstruire les conteneurs :

**Modifications Backend** :
- Modifiez les fichiers dans `./backend/src/`
- Nodemon redémarre automatiquement le serveur
- Les changements sont reflétés immédiatement

**Modifications Frontend** :
- Modifiez les fichiers dans `./frontend/src/`
- Le serveur de développement React recharge automatiquement à chaud
- Le navigateur se met à jour sans rafraîchissement

### Voir les Logs

Voir les logs de tous les services :
```bash
docker compose logs -f
```

Voir les logs d'un service spécifique :
```bash
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f mongodb
```

## 🔄 Commandes Courantes

### Arrêter l'Application

```bash
docker compose down
```

### Arrêter et Supprimer les Volumes (⚠️ Cela supprimera toutes les données)

```bash
docker compose down -v
```

### Reconstruire les Conteneurs

```bash
docker compose up -d --build
```

### Redémarrer un Service Spécifique

```bash
docker compose restart backend
docker compose restart frontend
```

### Accéder au Shell d'un Conteneur

```bash
docker exec -it client-management-backend sh
docker exec -it client-management-frontend sh
```

## 🧪 Tests et Validation

### Liste de Vérification des Tests Manuels

- [ ] Le frontend se charge à http://localhost:3000
- [ ] L'API backend répond à http://localhost:5000/api/clients
- [ ] Peut ajouter un nouveau client via le formulaire
- [ ] Le client apparaît dans la liste immédiatement
- [ ] Peut supprimer un client
- [ ] MongoDB Compass affiche la collection clients
- [ ] Arrêter les conteneurs avec `docker compose down`
- [ ] Démarrer les conteneurs avec `docker compose up -d`
- [ ] Les clients précédemment ajoutés existent toujours (persistance des données)
- [ ] Modifier le code backend et voir les changements sans reconstruction
- [ ] Modifier le code frontend et voir les changements sans reconstruction

### Points de Terminaison de l'API

Testez l'API avec curl ou Postman :

**Obtenir tous les clients** :
```bash
curl http://localhost:5000/api/clients
```

**Créer un client** :
```bash
curl -X POST http://localhost:5000/api/clients \
  -H "Content-Type: application/json" \
  -d '{"name":"Jean Dupont","email":"jean@example.com","phone":"01-23-45-67-89","company":"Acme Inc"}'
```

**Mettre à jour un client** :
```bash
curl -X PUT http://localhost:5000/api/clients/{id} \
  -H "Content-Type: application/json" \
  -d '{"name":"Jean Martin","email":"jean.martin@example.com"}'
```

**Supprimer un client** :
```bash
curl -X DELETE http://localhost:5000/api/clients/{id}
```

## 🐛 Dépannage

### Le frontend ne peut pas se connecter au backend

- Assurez-vous que tous les conteneurs fonctionnent : `docker compose ps`
- Vérifiez les logs du backend : `docker compose logs backend`
- Vérifiez que l'URL de l'API dans le frontend correspond à : `http://localhost:5000/api`

### Problèmes de connexion MongoDB

- Vérifiez que MongoDB est en bonne santé : `docker compose ps`
- Consultez les logs MongoDB : `docker compose logs mongodb`
- Assurez-vous que le port 27018 n'est pas utilisé par un autre service (mappé à 27017 en interne)

### Port déjà utilisé

Si vous obtenez des conflits de ports, arrêtez les autres services utilisant ces ports ou modifiez les ports dans `docker-compose.yml` :

```yaml
ports:
  - "3001:3000"  # Changez le port hôte (côté gauche)
```

## 📝 Variables d'Environnement

### Backend (.env)

```env
PORT=5000
MONGO_URI=mongodb://mongodb:27017/clientsdb
NODE_ENV=development
```

### Frontend

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🔒 Persistance des Données

Les données sont persistées en utilisant des volumes Docker :
- Nom du volume : `mongodb_data`
- Emplacement : Géré par Docker
- Les données survivent aux redémarrages et suppressions de conteneurs

Pour voir les volumes :
```bash
docker volume ls
```


## 📄 Licence

Ce projet est créé à des fins éducatives dans le cadre du TP Docker.

---

**Développé par** : `Lorrain Tchakoumi` et `Hornela Nawessi`
**Date** : Janvier 2026
**Cours** : TP Docker - Création et conteneurisation d'une mini-application CRUD
