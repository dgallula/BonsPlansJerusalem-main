# Backend Python - BonsPlansJerusalem API

API REST pour l'application BonsPlansJerusalem construite avec FastAPI.

## 🚀 Installation

1. Créer un environnement virtuel :
```bash
python -m venv venv
```

2. Activer l'environnement virtuel :
```bash
# Windows
.\venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

3. Installer les dépendances :
```bash
pip install -r requirements.txt
```

4. Configurer les variables d'environnement :
```bash
cp .env.example .env
# Éditer le fichier .env avec vos configurations
```

5. Créer la base de données PostgreSQL :
```bash
createdb bonsplansjerusalem
```

6. Exécuter les migrations (optionnel avec Alembic) :
```bash
alembic upgrade head
```

## 🏃 Lancement

### Mode développement
```bash
python main.py
```

Ou avec uvicorn directement :
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Mode production
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

## 📚 Documentation API

Une fois le serveur lancé, accédez à :
- Swagger UI : http://localhost:8000/docs
- ReDoc : http://localhost:8000/redoc

## 🔐 Endpoints principaux

### Authentication
- `POST /api/v1/auth/register` - Inscription
- `POST /api/v1/auth/login` - Connexion
- `GET /api/v1/auth/me` - Profil utilisateur

### Restaurants
- `GET /api/v1/restaurants` - Liste des restaurants
- `GET /api/v1/restaurants/{id}` - Détails d'un restaurant
- `POST /api/v1/restaurants` - Créer un restaurant
- `PUT /api/v1/restaurants/{id}` - Modifier un restaurant
- `DELETE /api/v1/restaurants/{id}` - Supprimer un restaurant

### Bons Plans
- `GET /api/v1/bons-plans` - Liste des bons plans
- `GET /api/v1/bons-plans/{id}` - Détails d'un bon plan
- `POST /api/v1/bons-plans` - Créer un bon plan
- `PUT /api/v1/bons-plans/{id}` - Modifier un bon plan
- `DELETE /api/v1/bons-plans/{id}` - Supprimer un bon plan

### Blog
- `GET /api/v1/blog` - Liste des articles
- `GET /api/v1/blog/{slug}` - Détails d'un article
- `POST /api/v1/blog` - Créer un article
- `PUT /api/v1/blog/{id}` - Modifier un article
- `DELETE /api/v1/blog/{id}` - Supprimer un article

### Contact
- `POST /api/v1/contact` - Envoyer un message
- `GET /api/v1/contact` - Liste des messages
- `PUT /api/v1/contact/{id}/read` - Marquer comme lu
- `DELETE /api/v1/contact/{id}` - Supprimer un message

## 🗄️ Structure du projet

```
backend-python/
├── app/
│   ├── api/
│   │   └── v1/
│   │       ├── auth.py
│   │       ├── restaurants.py
│   │       ├── bons_plans.py
│   │       ├── blog.py
│   │       └── contact.py
│   ├── core/
│   │   ├── config.py
│   │   ├── database.py
│   │   └── security.py
│   ├── models/
│   │   └── models.py
│   └── schemas/
│       └── schemas.py
├── main.py
├── requirements.txt
└── .env.example
```

## 🛠️ Technologies utilisées

- **FastAPI** - Framework web moderne et rapide
- **SQLAlchemy** - ORM pour Python
- **PostgreSQL** - Base de données relationnelle
- **Pydantic** - Validation des données
- **Python-Jose** - JWT tokens
- **Passlib** - Hachage des mots de passe
- **Uvicorn** - Serveur ASGI

## 📝 Notes

- Assurez-vous d'avoir PostgreSQL installé et en cours d'exécution
- Modifiez la clé secrète dans `.env` pour la production
- Les endpoints admin nécessitent une authentification
