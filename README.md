
# Laravel + React Monolithic Application

Une application web moderne monolithique basée sur Laravel 12, intégrant un frontend React (TypeScript) via Inertia.js et Vite. L’interface utilisateur est entièrement gérée côté Laravel, sans séparation de projet frontend/backend.

## Description

Ce projet propose une plateforme de gestion de réclamations citoyennes, avec :

- Backend Laravel 12 (API, logique métier, authentification)
- Frontend React 18 (TypeScript) intégré via Inertia.js
- Compilation et HMR assurés par Vite
- Authentification, gestion de profil, suivi et traitement des réclamations
- Interface en arabe (RTL) avec prise en charge du mode sombre

## Structure du projet

```
backend/
├── app/                # Modèles, Contrôleurs, Middleware Laravel
├── bootstrap/          # Bootstrap Laravel
├── config/             # Fichiers de configuration
├── database/           # Migrations, seeders, factories
├── public/             # Point d’entrée public (index.php, assets compilés)
├── resources/
│   ├── css/            # Feuilles de style (Tailwind)
│   ├── js/             # Code source React (pages, composants, hooks)
│   └── views/          # Blade (point d’entrée Inertia)
├── routes/             # Définition des routes Laravel
├── storage/            # Fichiers générés, logs, cache
├── tests/              # Tests unitaires et fonctionnels (Pest/PHPUnit)
├── artisan             # CLI Laravel
├── composer.json       # Dépendances PHP
├── package.json        # Dépendances JS/TS
├── vite.config.js      # Configuration Vite
└── tsconfig.json       # Configuration TypeScript
```

## Installation

### Prérequis

- PHP >= 8.2
- Node.js >= 18
- Composer
- npm

### 1. Installation des dépendances

```bash
cd backend

# Dépendances PHP
composer install

# Dépendances JS/TS
npm install
```

### 2. Configuration de l’environnement

Copiez le fichier d’exemple et générez la clé d’application :

```bash
cp .env.example .env
php artisan key:generate
```

Configurez la base de données dans `.env` (par défaut SQLite, voir `DB_CONNECTION`).

### 3. Migration de la base de données

```bash
php artisan migrate
```

### 4. Lancer le serveur de développement

Dans deux terminaux :

**Backend (API + SSR + assets) :**
```bash
php artisan serve
```

**Frontend (Vite pour React + HMR) :**
```bash
npm run dev
```

- Backend : http://localhost:8000
- Frontend (HMR) : http://localhost:5173 (utilisé en interne par Vite)

## Commandes utiles

- **Tests** : `php artisan test`
- **Build production** : `npm run build`
- **Optimisation Laravel** : `php artisan optimize`
- **Lint/Format JS** : `npm run lint` / `npm run format`

## Fonctionnalités principales

- Authentification Laravel (Inertia)
- Soumission, suivi et gestion des réclamations
- Tableau de bord administratif (accès restreint)
- Gestion du profil utilisateur et du mot de passe
- Interface réactive, moderne, et responsive

## Structure technique

- **Frontend** : React 18, TypeScript, Tailwind CSS, Inertia.js
- **Backend** : Laravel 12, Eloquent ORM, Middleware, Contrôleurs REST
- **Vue unique** : `resources/views/app.blade.php` (point d’entrée Inertia)
- **Pages React** : `resources/js/pages/`
- **Routes Laravel** : `routes/web.php`, `routes/auth.php`, `routes/settings.php`

## Variables d’environnement

Voir `.env.example` pour la liste complète :

- `APP_NAME`, `APP_ENV`, `APP_KEY`, `APP_DEBUG`, `APP_URL`
- `DB_CONNECTION`, `DB_DATABASE`, etc.

## Tests

- **Backend** : PHPUnit/Pest (`tests/`)
- **Commandes** : `php artisan test`

## Déploiement

1. Compiler les assets : `npm run build`
2. Optimiser Laravel : `php artisan optimize`
3. Configurer le serveur web pour pointer vers `public/index.php`

## Ressources

- [Documentation Laravel](https://laravel.com/docs)
- [Documentation Inertia.js](https://inertiajs.com)
- [Documentation React](https://react.dev)
- [Documentation Vite](https://vitejs.dev)

---

**NB :** Ce projet est désormais monolithique : tout le code (backend + frontend) réside dans le dossier `backend/`. Il n’y a plus de séparation physique entre API et SPA.

---
