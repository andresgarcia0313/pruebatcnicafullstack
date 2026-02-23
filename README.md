# Prueba Técnica Fullstack — XpertGroup

Aplicación exploradora de razas de gatos con autenticación de usuarios.

## Stack Tecnológico

- **Backend:** Node.js + Express + TypeScript + MongoDB (Mongoose)
- **Frontend:** Angular 21 + Angular Material + TypeScript
- **Base de datos:** MongoDB 7
- **Contenedores:** Docker + docker-compose

## Arquitectura

### Backend — Clean Architecture 4 Capas

```
Presentation → Application → Domain ← Infrastructure
(Express)      (Use Cases)   (Entities)  (MongoDB, APIs)
```

### Frontend — Feature-based + Smart/Dumb Components

```
Core (guards, interceptors, services)
Features (breeds, auth, profile) → Pages (smart) + Components (dumb)
Shared (navbar, utils)
```

## Requisitos Previos

- Node.js 20+
- MongoDB 7 (o Docker)
- Angular CLI (`npm install -g @angular/cli`)

## Inicio Rápido

### Opción 1: Docker (recomendado)

```bash
docker-compose up -d
```

- Frontend: http://localhost:4200
- Backend API: http://localhost:3000/api
- MongoDB: localhost:27017

### Opción 2: Desarrollo Local

**1. MongoDB:**

```bash
docker run -d -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=root -e MONGO_INITDB_ROOT_PASSWORD=password123 mongo:7
```

**2. Backend:**

```bash
cd backend
npm install
cp .env.example .env    # O crear .env con las variables necesarias
npm run dev
```

**3. Frontend:**

```bash
cd frontend
npm install
ng serve
```

## Endpoints API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/breeds` | Lista todas las razas |
| GET | `/api/breeds/search?q=bengal` | Buscar razas por nombre |
| GET | `/api/breeds/:breed_id` | Obtener raza por ID |
| GET | `/api/imagesbybreedid?breed_id=abys` | Imágenes de una raza |
| GET | `/api/login?email=x&password=y` | Login de usuario |
| GET | `/api/register?email=x&password=y&nombre=z` | Registro de usuario |

## Vistas Frontend

| Vista | Ruta | Descripción |
|-------|------|-------------|
| 1 | `/breeds` | Explorador: dropdown + carrusel + info + tabla |
| 2 | `/search` | Búsqueda con filtro de texto |
| 3 | `/auth/login` | Login |
| 4 | `/auth/register` | Registro |
| 5 | `/profile` | Perfil (protegida con AuthGuard) |

## Tests

```bash
# Backend (Jest)
cd backend && npm test

# Frontend (Vitest)
cd frontend && ng test
```

## Variables de Entorno (Backend)

```
PORT=3000
MONGODB_URI=mongodb://root:password123@localhost:27017/prueba_tecnica?authSource=admin
CAT_API_KEY=live_JBT0Ah0Nt12iyl2IpjQVLDWjcLk0GQwf4zI9wBMfmfejKmcC31mOJp4yJz5TsOUP
JWT_SECRET=xpertgroup-prueba-tecnica-jwt-secret-2024
```
