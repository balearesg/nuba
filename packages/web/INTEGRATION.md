# Backend Integration Guide

Este documento describe la integración del frontend con el backend JAdmin.

## Configuración

### Variables de Entorno

Crea un archivo `.env.local` en `public/web/` con las siguientes variables:

```env
EXTERNAL_API_URL=https://nuba-api-dev-897772267389.us-central1.run.app
EXTERNAL_API_TOKEN=tu-token-secreto-aqui
```

**Nota:** 
- `EXTERNAL_API_URL`: URL del backend externo (sin `NEXT_PUBLIC_` porque es privada del servidor)
- `EXTERNAL_API_TOKEN`: Token de autenticación para el backend externo (sin `NEXT_PUBLIC_` porque es privada del servidor)
- El backend de desarrollo está configurado por defecto. Para producción, actualiza estas variables con los valores de producción.

## Arquitectura

### Patrón BFF (Backend-For-Frontend)

El proyecto implementa un patrón BFF donde:
- El cliente hace llamadas a API Routes internas de Next.js (`/api/*`)
- Las API Routes actúan como intermediario y llaman al backend externo usando `EXTERNAL_API_TOKEN`
- El cliente nunca conoce la URL ni las credenciales del backend externo

**Flujo:**
```
Cliente (Browser) → API Route Next.js (/api/*) → Backend Externo (con EXTERNAL_API_TOKEN)
```

### Cliente API

El cliente API está organizado en módulos en `lib/api/` y proporciona métodos type-safe para comunicarse con el backend.

**Estructura:**
- `lib/api/base.ts` - Cliente base para el navegador (llama a rutas internas `/api/*`)
- `lib/api/server-client.ts` - Cliente HTTP para servidor (usa EXTERNAL_API_TOKEN)
- `lib/api/client.ts` - Cliente para Server Actions (usa server-client.ts)
- `lib/api/auth-browser.ts` - Funciones de autenticación para el cliente
- `lib/api/user-books-browser.ts` - Funciones para gestionar libros del usuario
- `lib/api/codes-browser.ts` - Funciones para gestionar códigos

**Características:**
- Manejo automático de tokens JWT (localStorage en cliente)
- Manejo de errores con `ApiError`
- Tipos TypeScript completos desde `@nuba/shared`
- Soporte para autenticación en cliente (browser)
- Patrón BFF para seguridad (credenciales del servidor nunca expuestas al cliente)

### Autenticación

El sistema de autenticación usa JWT tokens almacenados en localStorage (client-side).

**Flujo:**
1. Usuario hace login/register
2. Backend retorna token JWT
3. Token se almacena en localStorage
4. Token se incluye automáticamente en todas las requests autenticadas mediante header `Authorization: Bearer {token}`

### Endpoints Integrados

Todos los endpoints están disponibles a través de las API Routes internas de Next.js. El cliente llama a rutas como `/api/auth/login` que internamente se mapean al backend externo.

#### Autenticación
- `POST /api/auth/login` → `POST /api/v1/auth/login` (Backend externo)
- `POST /api/auth/register` → `POST /api/v1/auth/register` (Backend externo)
- `GET /api/auth/me` → `GET /api/v1/auth/user/me` (Backend externo)
- `POST /api/auth/forgot-password` → `POST /api/v1/auth/forgot-password` (Backend externo)
- `POST /api/auth/reset-password` → `POST /api/v1/auth/reset-password` (Backend externo)
- `POST /api/auth/change-password` → `POST /api/v1/auth/change-password` (Backend externo)
- `POST /api/auth/logout` → `POST /api/v1/auth/logout` (Backend externo)

#### Códigos
- `POST /api/codes` → `POST /api/v1/codes` (Backend externo) - Registrar código

#### User Books
- `GET /api/user-books` → `GET /api/v1/user-books` (Backend externo) - Listar libros del usuario
- `GET /api/user-books/:id` → `GET /api/v1/user-books/:id` (Backend externo) - Obtener libro del usuario por ID (incluye categorías y contenidos)
- `POST /api/user-books` → `POST /api/v1/user-books` (Backend externo) - Activar código (crear user-book) ⚠️ **Este es el endpoint correcto para activar códigos**

**Nota:** El endpoint `GET /api/user-books/:id` devuelve todas las categorías y contenidos del libro, por lo que no se necesitan endpoints adicionales de Books.

## Uso

### En Client Components (Hooks)

La aplicación usa hooks personalizados para gestionar el estado y las llamadas a la API:

```typescript
import { useBooks } from '@/hooks/useBooks';
import { useUserBooks } from '@/hooks/useUserBooks';
import { useCode } from '@/hooks/useCode';
import { useAuth } from '@/hooks/useAuth';

function MyComponent() {
  const { books, loading, error, refresh } = useBooks();
  const { userBooks, loading: userBooksLoading } = useUserBooks({ userId: user?.id });
  const { createCode, loading: codeLoading } = useCreateCode();
  const { user, login, logout } = useAuth();

  // Usar los datos y funciones
}
```

### Llamadas directas a la API

Si necesitas hacer llamadas directas sin hooks:

```typescript
import { getAllBooks, getBookById } from '@/lib/api/books-browser';
import { createUserBook } from '@/lib/api/user-books-browser';
import { login } from '@/lib/api/auth-browser';

// Obtener libros
const response = await getAllBooks({ page: 1, limit: 10 });

// Activar código (crear user-book)
const result = await createUserBook({ code: 'ABC123' });
```

## Manejo de Errores

Todos los errores del API se lanzan como `ApiError` con:
- `message`: Mensaje de error
- `statusCode`: Código HTTP
- `code`: Código de error del backend
- `details`: Detalles adicionales (opcional)

```typescript
try {
  await apiClient.login({ email, password });
} catch (error) {
  if (error instanceof ApiError) {
    if (error.statusCode === 401) {
      // Token inválido
    } else if (error.statusCode === 400) {
      // Error de validación
    }
  }
}
```

## Validación

La validación se realiza en dos niveles:

1. **Client-side**: Usando schemas Zod (en Server Actions)
2. **Server-side**: El backend valida todos los inputs

## Tipos TypeScript

Todos los tipos están disponibles desde `@nuba/shared`:

```typescript
import type {
  IBook,
  ICode,
  IUserBook,
  ICreateCodeInput,
  IGetAllBooksOutput,
} from '@nuba/shared';
```

## Testing

Para probar la integración:

1. Asegúrate de que el backend esté corriendo
2. Configura `EXTERNAL_API_URL` y `EXTERNAL_API_TOKEN` correctamente en `.env.local`
3. Inicia el servidor de desarrollo: `pnpm dev`
4. Prueba el flujo de login/register
5. Verifica que los libros del usuario se carguen en el dashboard
6. Prueba activar un código de libro
7. Verifica que el detalle del libro y su contenido se muestren correctamente

## Notas Importantes

- **Activación de códigos**: Usa `POST /api/v1/user-books` con `{ code: "..." }`, NO uses `POST /api/v1/codes`
- **Token de autenticación**: Se almacena en localStorage y se envía automáticamente en todas las requests
- **Estructura de datos**: Los libros del usuario vienen en `user-books` con la relación `user-book`, el libro asociado puede estar en la propiedad `book`

## Troubleshooting

### Error: "Cannot find module '@nuba/shared'"
- Asegúrate de que el paquete `@nuba/shared` esté instalado
- Ejecuta `pnpm install` en la raíz del proyecto

### Error: "401 Unauthorized"
- Verifica que el token esté siendo enviado correctamente
- Revisa que el token no haya expirado
- Intenta hacer login nuevamente

### Error: "Network error"
- Verifica que `EXTERNAL_API_URL` esté configurado correctamente
- Verifica que `EXTERNAL_API_TOKEN` esté configurado correctamente
- Asegúrate de que el backend esté corriendo
- Revisa la configuración de CORS en el backend

### Error: "EXTERNAL_API_TOKEN no está configurado"
- Asegúrate de que la variable `EXTERNAL_API_TOKEN` esté definida en `.env.local`
- Verifica que el archivo `.env.local` esté en la raíz de `public/web/`
- Reinicia el servidor de desarrollo después de agregar las variables de entorno

