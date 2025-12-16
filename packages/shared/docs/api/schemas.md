# API - Schemas

**Importación:** `@balearesg/jad-shared`

Schemas de validación Zod para todas las entidades.

## Entity Schemas

Cada entidad tiene schemas para crear, actualizar y consultar:

### Users

```typescript
import { 
  createUserSchema, 
  updateUserSchema, 
  getUsersQuerySchema 
} from '@balearesg/jad-shared';
```

### Profiles

```typescript
import { 
  createProfileSchema, 
  updateProfileSchema 
} from '@balearesg/jad-shared';
```

### Customers

```typescript
import { 
  createCustomerSchema, 
  updateCustomerSchema,
  getCustomersQuerySchema 
} from '@balearesg/jad-shared';
```

### Otros Módulos

Similar pattern para:
- `createModuleSchema`, `updateModuleSchema`
- `createNotificationSchema`
- `createEmailTemplateSchema`, `updateEmailTemplateSchema`
- `createSurveySchema`, `updateSurveySchema`
- `createCourierSchema`, `updateCourierSchema`
- etc.

---

## Common Schemas

### paginationSchema

Schema para parámetros de paginación.

```typescript
import { paginationSchema } from '@balearesg/jad-shared';

const pagination = paginationSchema.parse(req.query);
```

### uuidSchema

Schema para validación de UUID.

```typescript
import { uuidSchema } from '@balearesg/jad-shared';

const id = uuidSchema.parse(req.params.id);
```

### emailSchema

Schema para validación de email.

```typescript
import { emailSchema } from '@balearesg/jad-shared';

const email = emailSchema.parse(req.body.email);
```

---

## Uso en Backend

### Validación de Request Body

```typescript
import { validate } from '@balearesg/jad-backend/core';
import { createUserSchema } from '@balearesg/jad-shared';

router.post(
  '/users',
  validate({ body: createUserSchema }),
  userController.create
);
```

### Validación de Query Parameters

```typescript
import { validate } from '@balearesg/jad-backend/core';
import { getUsersQuerySchema } from '@balearesg/jad-shared';

router.get(
  '/users',
  validate({ query: getUsersQuerySchema }),
  userController.getAll
);
```

### Validación Manual

```typescript
import { createUserSchema } from '@balearesg/jad-shared';

const result = createUserSchema.safeParse(req.body);
if (!result.success) {
  // Manejar errores de validación
  throw new ValidationError('Invalid input', result.error.format());
}
```

---

## Estructura de Schemas

### Create Schema

```typescript
const createUserSchema = z.object({
  email: z.string().email(),
  names: z.string().min(1),
  // ... más campos
});
```

### Update Schema

```typescript
const updateUserSchema = z.object({
  email: z.string().email().optional(),
  names: z.string().min(1).optional(),
  // ... más campos (todos opcionales)
});
```

### Query Schema

```typescript
const getUsersQuerySchema = z.object({
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().max(100).optional(),
  search: z.string().optional(),
  // ... más filtros
});
```

---

## Ver También

- [Interfaces API](./interfaces.md) - Interfaces de entidades
- [Types API](./types.md) - Tipos de endpoints
- [Consuming Guide](../consuming/getting-started.md) - Uso en proyectos nuevos

