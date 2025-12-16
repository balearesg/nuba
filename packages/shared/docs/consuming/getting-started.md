# Consuming @balearesg/jad-shared in a New Project

Esta guía explica cómo consumir el paquete `@balearesg/jad-shared` en un proyecto nuevo.

## 📦 Instalación

### Paso 1: Instalar el paquete

```bash
pnpm add @balearesg/jad-shared
# o
npm install @balearesg/jad-shared
# o
yarn add @balearesg/jad-shared
```

### Paso 2: Configurar autenticación para GitHub Packages

Si aún no lo has hecho, configura tu token de GitHub en `.npmrc`:

```ini
@balearesg:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=tu_token_aqui
```

Ver [PUBLISHING.md](../../../PUBLISHING.md) para más detalles sobre tokens.

---

## 🚀 Uso Básico

### Importar Interfaces

```typescript
import { 
  IUsers, 
  ICreateUsers, 
  IUpdateUsers, 
  IUsersFilters 
} from '@balearesg/jad-shared';
```

### Importar Schemas

```typescript
import { 
  createUserSchema, 
  updateUserSchema, 
  getUsersQuerySchema 
} from '@balearesg/jad-shared';
```

### Importar Tipos de Endpoints

```typescript
import { 
  ICreateUsersInput, 
  ICreateUsersOutput,
  IGetAllUsersInput,
  IGetAllUsersOutput 
} from '@balearesg/jad-shared/types/users';
```

---

## 📁 Estructura del Paquete

El paquete exporta:

```
@balearesg/jad-shared
├── interfaces/          # Interfaces de entidades
├── schemas/            # Schemas de validación Zod
├── types/              # Tipos de endpoints
│   └── {entity}/       # Tipos por entidad
│       ├── create.ts
│       ├── get-all.ts
│       ├── get-by-id.ts
│       ├── update.ts
│       └── delete.ts
```

---

## 💻 Ejemplos de Uso

### Backend: Validación con Schemas

```typescript
// En tu controller
import { validate } from '@balearesg/jad-backend/core';
import { createUserSchema } from '@balearesg/jad-shared';

router.post(
  '/users',
  validate({ body: createUserSchema }),
  userController.create
);
```

### Backend: Tipos de Endpoints

```typescript
// En tu controller
import { ICreateUsersInput, ICreateUsersOutput } from '@balearesg/jad-shared/types/users/create';

create = asyncHandler(async (req: IAuthRequest, res: Response) => {
  const input = req.body as ICreateUsersInput;
  const user = await this.service.create(input);
  
  const output: ICreateUsersOutput = {
    success: true,
    data: user,
  };
  
  res.status(201).json(output);
});
```

### Frontend: Tipos de Entidades

```typescript
// En tu componente
import { IUsers, IUsersFilters } from '@balearesg/jad-shared';

const [users, setUsers] = useState<IUsers[]>([]);
const [filters, setFilters] = useState<IUsersFilters>({});
```

### Frontend: Tipos de API

```typescript
// En tu servicio
import { IGetAllUsersInput, IGetAllUsersOutput } from '@balearesg/jad-shared/types/users/get-all';

async function getUsers(input: IGetAllUsersInput): Promise<IGetAllUsersOutput> {
  const response = await apiService.get('/users', { params: input });
  return response.data;
}
```

---

## 🔧 Configuración de TypeScript

Asegúrate de que tu `tsconfig.json` incluya los tipos del paquete:

```json
{
  "compilerOptions": {
    "moduleResolution": "bundler",
    "types": ["node"]
  }
}
```

---

## 📚 Entidades Disponibles

### Core Entities

- `IUsers` - Usuarios
- `IProfiles` - Perfiles/Roles
- `ICustomers` - Clientes
- `IModules` - Módulos
- `INotifications` - Notificaciones
- `IEmailTemplates` - Plantillas de email
- `ISurveys` - Encuestas
- `IConversations` - Conversaciones
- `ICountries`, `IProvinces`, `ILocalities` - Entidades geográficas
- `ICouriers` - Mensajeros
- `IEntityActions` - Acciones de entidades
- `IWidgets` - Widgets

### Filter Interfaces

Cada entidad tiene una interfaz de filtros correspondiente:

- `IUsersFilters`
- `IProfilesFilters`
- `ICustomersFilters`
- etc.

---

## 🎯 Patrones de Uso

### Patrón de Endpoints

Cada endpoint tiene tipos Input y Output:

```typescript
// Create
ICreate{Entity}Input    // Request body
ICreate{Entity}Output   // Response

// Get All
IGetAll{Entity}Input    // Query parameters
IGetAll{Entity}Output   // Response

// Get By ID
IGetById{Entity}Input   // Path parameters
IGetById{Entity}Output  // Response

// Update
IUpdate{Entity}Input    // Request body
IUpdate{Entity}Output   // Response

// Delete
IDelete{Entity}Input    // Path parameters
IDelete{Entity}Output   // Response
```

### Patrón de Schemas

Cada entidad tiene schemas de validación:

```typescript
create{Entity}Schema     // Validación para crear
update{Entity}Schema     // Validación para actualizar
get{Entity}QuerySchema   // Validación para queries
```

---

## 🔗 Ver También

- [Interfaces API](../api/interfaces.md) - Todas las interfaces disponibles
- [Schemas API](../api/schemas.md) - Todos los schemas disponibles
- [Types API](../api/types.md) - Todos los tipos de endpoints
- [Repositories API](../api/repositories.md) - Interfaces de repositorios
- [Pagination API](../api/pagination.md) - Tipos de paginación

---

## ⚠️ Mejores Prácticas

1. **Siempre usar tipos compartidos**: No redefinir tipos localmente
2. **Usar schemas para validación**: Proporcionan validación en runtime
3. **Mantener interfaces mínimas**: Solo incluir campos necesarios
4. **Documentar tipos complejos**: Agregar comentarios JSDoc cuando sea necesario
5. **Compatibilidad de versiones**: Los cambios en tipos compartidos afectan a todos los consumidores

