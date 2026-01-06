# User Books Endpoints (Nuba)

Base path: `/api/v1/user-books`

Módulo de relación entre usuarios y libros (libros asignados a usuarios). Este módulo está diseñado para ser consumido por otros backends, por lo que **el `userId` debe pasarse explícitamente** y tiene **prioridad absoluta** sobre cualquier identificación por token.

## ⚠️ Importante: Requisito de userId Explícito

**Este módulo NO utiliza el `userId` del token de autenticación.** Todos los endpoints requieren que se pase el `userId` explícitamente:

- **Endpoints GET**: `userId` se envía como **query parameter** (ej: `?userId=xxx`)
- **Endpoints POST**: `userId` se envía en el **body** de la petición

El `userId` proporcionado tiene **prioridad absoluta** y se utiliza para todas las operaciones de filtrado y validación, independientemente del usuario autenticado en el token.

---

## Available Endpoints

### 1. Get All User Books

Obtiene todos los libros asociados a un usuario específico.

- **Method**: `GET`  
- **Path**: `/api/v1/user-books`  
- **Auth**: Required (token de autenticación)  
- **Description**: Lista todas las relaciones usuario-libro del usuario especificado, con paginación y filtros estándar.

**Request:**

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `userId` (requerido): UUID del usuario
- `page` (opcional): Número de página (default: 1)
- `limit` (opcional): Cantidad de resultados por página (default: 10)
- `order` (opcional): Campo para ordenar
- `asc` / `des` (opcional): Dirección del ordenamiento
- `bookId` (opcional): Filtrar por ID de libro
- `codeId` (opcional): Filtrar por ID de código

**Ejemplo de Request:**
```bash
GET /api/v1/user-books?userId=550e8400-e29b-41d4-a716-446655440000&page=1&limit=10
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "user-book-uuid",
      "userId": "550e8400-e29b-41d4-a716-446655440000",
      "bookId": "book-uuid",
      "codeId": "code-uuid",
      "timeCreated": "2024-01-01T00:00:00.000Z",
      "timeUpdated": "2024-01-01T00:00:00.000Z",
      "createdBy": "user-uuid",
      "updatedBy": "user-uuid",
      "book": {
        "id": "book-uuid",
        "name": "Nombre del Libro",
        "description": "Descripción del libro",
        "coverImg": "url-to-cover",
        "active": true,
        "seriesId": "series-uuid",
        "seriesName": "Nombre de la Serie"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

**Errores:**
- `400 Bad Request`: Si `userId` no se proporciona o no es un UUID válido
- `401 Unauthorized`: Si el token de autenticación es inválido o no se proporciona

---

### 2. Get Book with Categories and Content

Obtiene el libro completo asociado a un `user-book` específico, incluyendo todas sus categorías y el contenido asociado, estructurado y anidado.

- **Method**: `GET`  
- **Path**: `/api/v1/user-books/:id`  
- **Auth**: Required (token de autenticación)  
- **Description**: Obtiene el libro completo con todas sus categorías y contenido. Valida que el `user-book` pertenezca al usuario especificado.

**Request:**

**Headers:**
```
Authorization: Bearer {token}
```

**Path Parameters:**
- `id` (requerido): UUID del `user-book` (no del libro)

**Query Parameters:**
- `userId` (requerido): UUID del usuario (para validar pertenencia)

**Ejemplo de Request:**
```bash
GET /api/v1/user-books/550e8400-e29b-41d4-a716-446655440000?userId=550e8400-e29b-41d4-a716-446655440000
```

**Response (200 OK):**
```json
{
  "status": true,
  "data": {
    "id": "book-uuid",
    "seriesId": "series-uuid",
    "name": "Nombre del Libro",
    "description": "Descripción del libro",
    "timeCreated": "2024-01-01T00:00:00.000Z",
    "timeUpdated": "2024-01-01T00:00:00.000Z",
    "createdBy": "user-uuid",
    "updatedBy": "user-uuid",
    "active": true,
    "coverImg": "url-to-cover",
    "santillanaId": "santillana-id",
    "booksCategories": [
      {
        "id": "book-category-uuid",
        "bookId": "book-uuid",
        "categoryId": "category-uuid",
        "category": {
          "id": "category-uuid",
          "title": "Nombre de la Categoría",
          "description": "Descripción de la categoría",
          "active": true,
          "coverImg": "url-to-cover",
          "timeCreated": "2024-01-01T00:00:00.000Z",
          "timeUpdated": "2024-01-01T00:00:00.000Z",
          "createdBy": "user-uuid",
          "updatedBy": "user-uuid"
        },
        "timeCreated": "2024-01-01T00:00:00.000Z",
        "timeUpdated": "2024-01-01T00:00:00.000Z",
        "content": [
          {
            "id": "content-uuid",
            "bookCategoryId": "book-category-uuid",
            "type": "video",
            "name": "Título del Contenido",
            "title": "Título del Contenido",
            "description": "Descripción del contenido",
            "timeCreated": "2024-01-01T00:00:00.000Z",
            "timeUpdated": "2024-01-01T00:00:00.000Z",
            "createdBy": "user-uuid",
            "updatedBy": "user-uuid",
            "active": true,
            "thumbnailImg": "url-to-thumbnail",
            "url": "url-to-content"
          }
        ]
      }
    ]
  }
}
```

**Errores:**
- `400 Bad Request`: Si `userId` no se proporciona o no es un UUID válido
- `404 Not Found`: Si el `user-book` no existe o no pertenece al usuario especificado
- `401 Unauthorized`: Si el token de autenticación es inválido o no se proporciona

---

### 3. Create User Book

Registra un libro para un usuario específico usando un código de activación.

- **Method**: `POST`  
- **Path**: `/api/v1/user-books`  
- **Auth**: Required (token de autenticación)  
- **Description**: Registra un libro para el usuario especificado usando un código. El código se valida con la API externa de Santillana y se marca como consumido.

**Request:**

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body:**
```typescript
{
  code: string;     // Código del libro a registrar (mínimo 1 carácter, requerido)
  userId: string;   // UUID del usuario (requerido)
}
```

**Ejemplo de Request Body:**
```json
{
  "code": "ABC123XYZ",
  "userId": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Response (201 Created):**
```json
{
  "status": true,
  "data": {
    "id": "user-book-uuid",
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "bookId": "book-uuid",
    "codeId": "code-uuid",
    "timeCreated": "2024-01-01T00:00:00.000Z",
    "timeUpdated": "2024-01-01T00:00:00.000Z",
    "createdBy": "550e8400-e29b-41d4-a716-446655440000",
    "updatedBy": "550e8400-e29b-41d4-a716-446655440000"
  },
  "message": "El libro Nombre del Libro se ha registrado con éxito. Ahora puede acceder a su contenido."
}
```

**Errores:**
- `400 Bad Request`: 
  - Si el código es inválido o no está habilitado
  - Si el código ya fue consumido por otra persona
  - Si el libro no posee material disponible en ValeSaber
  - Si `userId` o `code` no se proporcionan o son inválidos
- `409 Conflict`: Si el libro ya está registrado para el usuario especificado
- `401 Unauthorized`: Si el token de autenticación es inválido o no se proporciona

**Nota sobre el proceso de registro:**
1. El código se valida con la API externa de Santillana
2. Se verifica que el código esté habilitado y no consumido
3. Se busca el libro correspondiente en la base de datos local
4. Se verifica que el usuario no tenga ya ese libro registrado
5. Se crea la relación usuario-libro
6. Se marca el código como consumido en la API externa

---

## Ejemplos de Implementación

### Ejemplo 1: Obtener todos los libros de un usuario (Node.js/TypeScript)

```typescript
import axios from 'axios';

async function getUserBooks(userId: string, token: string) {
  try {
    const response = await axios.get(
      `https://api.example.com/api/v1/user-books`,
      {
        params: {
          userId: userId,
          page: 1,
          limit: 10
        },
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('Error fetching user books:', error);
    throw error;
  }
}
```

### Ejemplo 2: Obtener libro con categorías y contenido (Node.js/TypeScript)

```typescript
async function getBookWithContent(userBookId: string, userId: string, token: string) {
  try {
    const response = await axios.get(
      `https://api.example.com/api/v1/user-books/${userBookId}`,
      {
        params: {
          userId: userId
        },
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('Error fetching book with content:', error);
    throw error;
  }
}
```

### Ejemplo 3: Registrar un libro con código (Node.js/TypeScript)

```typescript
async function registerBook(code: string, userId: string, token: string) {
  try {
    const response = await axios.post(
      `https://api.example.com/api/v1/user-books`,
      {
        code: code,
        userId: userId
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 409) {
        console.error('El libro ya está registrado para este usuario');
      } else if (error.response?.status === 400) {
        console.error('Código inválido o libro no disponible:', error.response.data);
      }
    }
    throw error;
  }
}
```

### Ejemplo 4: Uso con fetch (JavaScript)

```javascript
// Obtener todos los libros de un usuario
async function getUserBooks(userId, token) {
  const url = new URL('https://api.example.com/api/v1/user-books');
  url.searchParams.append('userId', userId);
  url.searchParams.append('page', '1');
  url.searchParams.append('limit', '10');
  
  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return await response.json();
}

// Registrar un libro
async function registerBook(code, userId, token) {
  const response = await fetch('https://api.example.com/api/v1/user-books', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      code: code,
      userId: userId
    })
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Error al registrar el libro');
  }
  
  return await response.json();
}
```

---

## Notas Importantes

### Autenticación vs Identificación de Usuario

- **Autenticación**: Todos los endpoints requieren un token válido en el header `Authorization: Bearer {token}`. Este token identifica al backend que hace la petición, no al usuario final.

- **Identificación de Usuario**: El `userId` se pasa explícitamente y tiene **prioridad absoluta**. El módulo **NO utiliza** el `userId` del token de autenticación, incluso si está disponible.

### Validación de Pertenencia

Todos los endpoints validan que los recursos pertenezcan al `userId` especificado:
- `GET /api/v1/user-books`: Solo devuelve user-books del `userId` especificado
- `GET /api/v1/user-books/:id`: Valida que el user-book pertenezca al `userId` especificado
- `POST /api/v1/user-books`: Registra el libro para el `userId` especificado

### Manejo de Errores

Los errores siguen el formato estándar:
```json
{
  "success": false,
  "error": {
    "message": "Descripción del error",
    "code": 400
  }
}
```

### Paginación

Los endpoints que devuelven listas soportan paginación estándar:
- `page`: Número de página (default: 1)
- `limit`: Resultados por página (default: 10)
- `order`: Campo para ordenar
- `asc` / `des`: Dirección del ordenamiento

### Códigos de Estado HTTP

- `200 OK`: Operación exitosa (GET)
- `201 Created`: Recurso creado exitosamente (POST)
- `400 Bad Request`: Error de validación o datos inválidos
- `401 Unauthorized`: Token de autenticación inválido o faltante
- `404 Not Found`: Recurso no encontrado o no pertenece al usuario
- `409 Conflict`: El libro ya está registrado para el usuario

