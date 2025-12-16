# API - Types

**Importación:** `@balearesg/jad-shared/types/{entity}/{endpoint}`

Tipos TypeScript para inputs y outputs de endpoints.

## Estructura

Cada entidad tiene tipos organizados por endpoint:

```
types/
└── {entity}/
    ├── create.ts      # ICreate{Entity}Input, ICreate{Entity}Output
    ├── get-all.ts     # IGetAll{Entity}Input, IGetAll{Entity}Output
    ├── get-by-id.ts   # IGetById{Entity}Input, IGetById{Entity}Output
    ├── update.ts      # IUpdate{Entity}Input, IUpdate{Entity}Output
    └── delete.ts      # IDelete{Entity}Input, IDelete{Entity}Output
```

---

## Patrón de Tipos

### Create Endpoint

```typescript
import { ICreateUsersInput, ICreateUsersOutput } from '@balearesg/jad-shared/types/users/create';

// Input: Request body
interface ICreateUsersInput extends ICreateUsers {}

// Output: Response
interface ICreateUsersOutput {
  success: boolean;
  data: IUsers;
}
```

### Get All Endpoint

```typescript
import { IGetAllUsersInput, IGetAllUsersOutput } from '@balearesg/jad-shared/types/users/get-all';

// Input: Query parameters
interface IGetAllUsersInput {
  page?: number;
  limit?: number;
  search?: string;
  // ... filtros
}

// Output: Paginated response
interface IGetAllUsersOutput {
  status: boolean;
  data: IUsers[];
  links: IPaginationLinks;
  meta: IPaginationMeta;
}
```

### Get By ID Endpoint

```typescript
import { IGetByIdUsersInput, IGetByIdUsersOutput } from '@balearesg/jad-shared/types/users/get-by-id';

// Input: Path parameters
interface IGetByIdUsersInput {
  id: string; // UUID
}

// Output: Single entity
interface IGetByIdUsersOutput {
  status: boolean;
  data: IUsers;
}
```

### Update Endpoint

```typescript
import { IUpdateUsersInput, IUpdateUsersOutput } from '@balearesg/jad-shared/types/users/update';

// Input: Request body (partial)
interface IUpdateUsersInput extends Partial<ICreateUsers> {}

// Output: Updated entity
interface IUpdateUsersOutput {
  status: boolean;
  data: IUsers;
}
```

### Delete Endpoint

```typescript
import { IDeleteUsersInput, IDeleteUsersOutput } from '@balearesg/jad-shared/types/users/delete';

// Input: Path parameters
interface IDeleteUsersInput {
  id: string; // UUID
}

// Output: Success confirmation
interface IDeleteUsersOutput {
  status: boolean;
  message?: string;
}
```

---

## Entidades Disponibles

Tipos disponibles para:

- `users` - Usuarios
- `customers` - Clientes
- `couriers` - Mensajeros
- `profiles` - Perfiles
- `modules` - Módulos
- `notifications` - Notificaciones
- `email-templates` - Plantillas de email
- `surveys` - Encuestas
- `site-content` - Contenido del sitio
- `system_logs` - Logs del sistema

---

## Uso en Backend

### Controller

```typescript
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

### Service

```typescript
import { ICreateUsersInput } from '@balearesg/jad-shared/types/users/create';
import { IUsers } from '@balearesg/jad-shared';

async create(input: ICreateUsersInput): Promise<IUsers> {
  // Lógica de negocio
  return await this.repository.create(input);
}
```

---

## Uso en Frontend

### Service

```typescript
import { IGetAllUsersInput, IGetAllUsersOutput } from '@balearesg/jad-shared/types/users/get-all';

async function getUsers(input: IGetAllUsersInput): Promise<IGetAllUsersOutput> {
  const response = await apiService.get('/users', { params: input });
  return response.data;
}
```

### Component

```typescript
import { IUsers } from '@balearesg/jad-shared';
import { IGetAllUsersInput } from '@balearesg/jad-shared/types/users/get-all';

const [users, setUsers] = useState<IUsers[]>([]);

const loadUsers = async (input: IGetAllUsersInput) => {
  const result = await getUsers(input);
  setUsers(result.data);
};
```

---

## Ver También

- [Interfaces API](./interfaces.md) - Interfaces de entidades
- [Schemas API](./schemas.md) - Schemas de validación
- [Pagination API](./pagination.md) - Tipos de paginación

