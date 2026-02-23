# Prueba Teórica — Respuestas

## 1. Diferencia entre `app.use()` y `app.get()` en Express

`app.use()` registra middleware que se ejecuta para **cualquier método HTTP** (GET, POST, PUT, DELETE, etc.) en la ruta especificada y sus subrutas. Se usa para funcionalidad transversal como autenticación, logging o parseo del body.

`app.get()` registra un handler que solo responde a solicitudes **HTTP GET** en la ruta exacta. Igualmente existen `app.post()`, `app.put()`, `app.delete()`, etc.

```typescript
// Middleware — se ejecuta en TODAS las peticiones a /api/*
app.use('/api', cors(), helmet());

// Handler — solo responde a GET /api/breeds
app.get('/api/breeds', (req, res) => {
  res.json(breeds);
});
```

**Diferencias clave:**

| Característica | `app.use()` | `app.get()` |
|---|---|---|
| Métodos HTTP | Todos | Solo GET |
| Subrutas | Sí (`/api` captura `/api/breeds`) | No (ruta exacta) |
| Propósito | Middleware transversal | Endpoint específico |
| Orden de ejecución | Se ejecuta en orden de registro | Se ejecuta cuando coincide ruta + método |

---

## 2. Sistema de ruteo en Express

El sistema de ruteo de Express determina cómo la aplicación responde a solicitudes HTTP en endpoints específicos. Funciona como un patrón de coincidencia que mapea combinaciones de **método HTTP + URL** a funciones handler.

**Componentes del ruteo:**

1. **Router**: Instancia que agrupa rutas relacionadas. Permite modularizar la aplicación.
2. **Ruta**: Combinación de path + método HTTP + handler(s).
3. **Parámetros**: Segmentos dinámicos en la URL (`:id`).
4. **Query strings**: Parámetros opcionales después de `?`.
5. **Middleware de ruta**: Funciones intermedias específicas a una ruta.

```typescript
// Router modular
const breedRouter = Router();

// Parámetros de ruta
breedRouter.get('/:breed_id', controller.getById);
// Coincide con: GET /breeds/abys → req.params.breed_id = 'abys'

// Query strings
breedRouter.get('/search', controller.search);
// Coincide con: GET /breeds/search?q=bengal → req.query.q = 'bengal'

// Montar router en la app
app.use('/api/breeds', breedRouter);
```

**Flujo de una request:**

```
Request → app.use() middlewares → Router matching → Route handler → Response
```

Express evalúa las rutas **en orden de registro**. La primera coincidencia gana. Por eso el orden importa: `/search` debe registrarse antes que `/:breed_id`, o la ruta paramétrica capturaría "search" como un ID.

---

## 3. CORS (Cross-Origin Resource Sharing)

CORS es un mecanismo de seguridad del navegador que controla qué dominios pueden acceder a recursos de un servidor. Por defecto, los navegadores bloquean peticiones HTTP desde un origen (dominio + protocolo + puerto) diferente al del servidor — esto se llama **Same-Origin Policy**.

**¿Por qué existe?** Para prevenir que sitios maliciosos hagan peticiones a APIs en nombre del usuario (ataques CSRF/XSS).

**¿Cómo funciona?**

1. El navegador envía una **preflight request** (OPTIONS) al servidor.
2. El servidor responde con headers que indican qué orígenes, métodos y headers están permitidos.
3. Si el origen está permitido, el navegador permite la petición real.

**Configuración en Express:**

```typescript
import cors from 'cors';

// Opción 1: Permitir todos los orígenes (desarrollo)
app.use(cors());

// Opción 2: Configuración restrictiva (producción)
app.use(cors({
  origin: ['https://miapp.com', 'https://admin.miapp.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));
```

**Headers CORS clave:**

| Header | Propósito |
|---|---|
| `Access-Control-Allow-Origin` | Orígenes permitidos |
| `Access-Control-Allow-Methods` | Métodos HTTP permitidos |
| `Access-Control-Allow-Headers` | Headers personalizados permitidos |
| `Access-Control-Allow-Credentials` | Permite envío de cookies |

---

## 4. Ciclo de vida de un componente en Angular

Angular gestiona la creación, renderización, actualización y destrucción de componentes a través de **lifecycle hooks** — métodos que se ejecutan en momentos específicos.

**Orden de ejecución:**

```
constructor()          → Instanciar clase (no usar para lógica)
    ↓
ngOnChanges()          → Cuando cambian @Input() (primera vez y subsecuentes)
    ↓
ngOnInit()             → Inicialización del componente (una sola vez)
    ↓
ngDoCheck()            → Cada ciclo de detección de cambios
    ↓
ngAfterContentInit()   → Después de proyectar contenido (ng-content)
    ↓
ngAfterContentChecked() → Después de verificar contenido proyectado
    ↓
ngAfterViewInit()      → Después de inicializar la vista (template)
    ↓
ngAfterViewChecked()   → Después de verificar la vista
    ↓
[... ciclo se repite con detección de cambios ...]
    ↓
ngOnDestroy()          → Antes de destruir el componente (cleanup)
```

**Los más usados en la práctica:**

| Hook | Uso típico |
|---|---|
| `ngOnInit` | Llamadas HTTP, inicializar datos, suscripciones |
| `ngOnChanges` | Reaccionar a cambios en `@Input()` |
| `ngOnDestroy` | Cancelar suscripciones, liberar recursos |
| `ngAfterViewInit` | Acceder a elementos del DOM |

**Nota sobre Angular moderno (17+):** Con Signals, muchos escenarios que antes requerían `ngOnChanges` se resuelven con `computed()` y `effect()`, que son reactivos por naturaleza.

---

## 5. Sistema de ruteo en Angular

El Router de Angular es un módulo que permite la **navegación entre vistas** (componentes) sin recargar la página completa — implementa una Single Page Application (SPA).

**Componentes del sistema:**

1. **Routes**: Array de configuración que mapea URLs a componentes.
2. **RouterOutlet**: Directiva que marca dónde renderizar el componente de la ruta activa.
3. **RouterLink**: Directiva para navegación declarativa en templates.
4. **Router**: Servicio para navegación programática.
5. **Guards**: Funciones que protegen rutas (autenticación, permisos).
6. **Resolvers**: Pre-cargan datos antes de activar una ruta.

```typescript
// Configuración de rutas
const routes: Routes = [
  { path: '', redirectTo: 'breeds', pathMatch: 'full' },
  {
    path: 'breeds',
    loadComponent: () => import('./breed-explorer.component')
      .then(m => m.BreedExplorerComponent),  // Lazy loading
  },
  {
    path: 'profile',
    canActivate: [authGuard],  // Guard funcional
    loadComponent: () => import('./user-profile.component')
      .then(m => m.UserProfileComponent),
  },
  { path: '**', redirectTo: 'breeds' },  // Wildcard
];

// En el template
<nav>
  <a routerLink="/breeds" routerLinkActive="active">Explorar</a>
</nav>
<router-outlet />

// Navegación programática
this.router.navigate(['/profile']);
```

**Lazy loading** es una estrategia clave: los componentes se cargan solo cuando el usuario navega a su ruta, reduciendo el bundle inicial.

---

## 6. Patrón Observable en Angular

Un **Observable** (de la librería RxJS) representa un flujo de datos asíncrono que puede emitir múltiples valores a lo largo del tiempo. Es el patrón fundamental para manejar asincronía en Angular.

**Conceptos clave:**

- **Observable**: Productor de datos (flujo frío — no emite hasta que alguien se suscribe).
- **Observer**: Consumidor que define callbacks: `next`, `error`, `complete`.
- **Subscription**: Conexión activa entre Observable y Observer.
- **Operators**: Funciones que transforman el flujo (map, filter, switchMap, etc.).

```typescript
// HttpClient retorna Observables
this.http.get<Breed[]>('/api/breeds').pipe(
  map(breeds => breeds.filter(b => b.origin === 'Egypt')),
  catchError(err => of([]))  // Fallback
).subscribe({
  next: (breeds) => this.breeds = breeds,
  error: (err) => console.error(err),
});
```

**Observable vs Promise:**

| Característica | Observable | Promise |
|---|---|---|
| Valores | Múltiples | Uno solo |
| Cancelación | Sí (unsubscribe) | No nativa |
| Lazy | Sí (no ejecuta sin subscribe) | No (ejecuta al crear) |
| Operadores | +100 (map, filter, merge...) | then/catch |

**Uso en Angular:**

- `HttpClient` retorna Observables para llamadas HTTP.
- `Router.events` emite eventos de navegación.
- `FormControl.valueChanges` emite cambios en formularios reactivos.
- `ActivatedRoute.params` emite parámetros de ruta.

**Nota:** Angular moderno introduce `toSignal()` para convertir Observables a Signals, simplificando el consumo en templates sin necesidad de `subscribe()` o el pipe `async`.

---

## 7. División de capas en Express y Angular

### Express — Backend (Clean Architecture)

| Capa | Responsabilidad | Dependencias |
|---|---|---|
| **Domain** | Entidades de negocio (interfaces), contratos de repositorios y servicios, errores de dominio | Ninguna (capa más interna) |
| **Application** | Casos de uso que orquestan la lógica de negocio, DTOs para validación de entrada | Solo Domain |
| **Infrastructure** | Implementaciones concretas: conexión a BD (Mongoose), servicios externos (TheCatAPI con Axios), hashing (bcrypt), configuración de entorno | Domain (implementa interfaces) |
| **Presentation** | Controllers que traducen HTTP ↔ DTOs, rutas Express, middlewares (error handler, CORS, validación) | Application (invoca use cases) |

```
Presentation → Application → Domain ← Infrastructure
```

La **Dependency Rule** es el principio rector: las dependencias siempre apuntan hacia adentro. Domain no conoce la existencia de Express, MongoDB ni Axios.

### Angular — Frontend (Feature-based + Smart/Dumb)

| Capa | Responsabilidad | Ejemplo |
|---|---|---|
| **Core** | Servicios singleton, modelos/interfaces, guards, interceptors HTTP | `AuthService`, `authGuard`, `authInterceptor` |
| **Features** | Módulos funcionales auto-contenidos con páginas (smart) y componentes (dumb) | `breeds/`, `auth/`, `profile/` |
| **Shared** | Componentes y pipes reutilizables entre features | `NavbarComponent`, `LoadingSpinner` |

**Patrón Smart/Dumb dentro de cada Feature:**

| Tipo | Características | Ejemplo |
|---|---|---|
| **Smart (Pages)** | Inyectan servicios, manejan estado, orquestan lógica | `BreedExplorerComponent` |
| **Dumb (Components)** | Reciben datos via `@Input()`, emiten eventos via `@Output()`, sin lógica de negocio | `BreedTableComponent`, `BreedCarouselComponent` |

Esta separación maximiza la **testeabilidad** (componentes dumb son funciones puras de sus inputs) y la **reutilización** (un componente dumb puede usarse en múltiples páginas sin modificación).
