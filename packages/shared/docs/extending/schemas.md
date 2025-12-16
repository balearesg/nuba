# Extending - Adding Schemas

Guía para agregar nuevos schemas de validación Zod en tu proyecto.

## 📋 Estructura

Crea tus schemas siguiendo la misma estructura que el paquete base:

```
src/shared/schemas/
├── my-entity.schema.ts
├── my-other-entity.schema.ts
└── index.ts
```

---

## 🎯 Crear Schemas para una Entidad

### Paso 1: Schema de Creación

```typescript
// src/shared/schemas/my-entity.schema.ts
import { z } from 'zod';

export const createMyEntitySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  active: z.boolean().optional().default(true),
});
```

### Paso 2: Schema de Actualización

```typescript
// src/shared/schemas/my-entity.schema.ts
export const updateMyEntitySchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  active: z.boolean().optional(),
});
```

### Paso 3: Schema de Query (si aplica)

```typescript
// src/shared/schemas/my-entity.schema.ts
export const getMyEntityQuerySchema = z.object({
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().max(100).optional(),
  search: z.string().optional(),
  active: z.boolean().optional(),
});
```

### Paso 4: Exportar desde index.ts

```typescript
// src/shared/schemas/index.ts
export * from './my-entity.schema.js';
export * from './my-other-entity.schema.js';
```

---

## 📝 Ejemplo Completo

```typescript
// src/shared/schemas/products.schema.ts
import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().optional(),
  price: z.number().positive('Price must be positive'),
  stock: z.number().int().min(0, 'Stock cannot be negative'),
  active: z.boolean().optional().default(true),
  categoryId: z.string().uuid('Invalid category ID'),
});

export const updateProductSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  price: z.number().positive().optional(),
  stock: z.number().int().min(0).optional(),
  active: z.boolean().optional(),
  categoryId: z.string().uuid().optional(),
});

export const getProductsQuerySchema = z.object({
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().max(100).optional(),
  search: z.string().optional(),
  categoryId: z.string().uuid().optional(),
  active: z.boolean().optional(),
  minPrice: z.number().positive().optional(),
  maxPrice: z.number().positive().optional(),
});
```

---

## 🔧 Validaciones Comunes

### UUID

```typescript
z.string().uuid('Invalid UUID format')
```

### Email

```typescript
z.string().email('Invalid email format')
```

### Fechas

```typescript
z.union([z.string().datetime(), z.date()])
```

### Enums

```typescript
z.enum(['option1', 'option2', 'option3'])
```

### Validación Condicional

```typescript
z.object({
  type: z.enum(['single', 'multiple', 'text']),
  options: z.string().nullable().optional(),
}).refine(
  (data) => {
    if (data.type === 'text') {
      return data.options === null;
    }
    return data.options !== null;
  },
  { message: 'Options required for single/multiple types' }
)
```

---

## 🔗 Usar Schemas del Paquete Base

### Importar Schemas Comunes

```typescript
import { paginationSchema, uuidSchema } from '@balearesg/jad-shared';

export const getMyEntityQuerySchema = z.object({
  ...paginationSchema.shape,
  search: z.string().optional(),
});
```

### Extender Schemas Existentes

```typescript
import { createUserSchema } from '@balearesg/jad-shared';

export const createExtendedUserSchema = createUserSchema.extend({
  customField: z.string().min(1),
});
```

---

## 💻 Uso en Backend

### Validación de Request Body

```typescript
import { validate } from '@balearesg/jad-backend/core';
import { createMyEntitySchema } from '../shared/schemas/my-entity.schema.js';

router.post(
  '/my-entities',
  validate({ body: createMyEntitySchema }),
  controller.create
);
```

### Validación de Query Parameters

```typescript
import { validate } from '@balearesg/jad-backend/core';
import { getMyEntityQuerySchema } from '../shared/schemas/my-entity.schema.js';

router.get(
  '/my-entities',
  validate({ query: getMyEntityQuerySchema }),
  controller.getAll
);
```

### Validación Manual

```typescript
import { createMyEntitySchema } from '../shared/schemas/my-entity.schema.js';

const result = createMyEntitySchema.safeParse(req.body);
if (!result.success) {
  throw new ValidationError('Invalid input', result.error.format());
}
```

---

## ✅ Checklist

- [ ] Schema de creación definido (`create{Entity}Schema`)
- [ ] Schema de actualización definido (`update{Entity}Schema`)
- [ ] Schema de query definido (si aplica) (`get{Entity}QuerySchema`)
- [ ] Validaciones apropiadas (min, max, email, uuid, etc.)
- [ ] Mensajes de error descriptivos
- [ ] Exportado desde `index.ts`
- [ ] Probado con casos válidos e inválidos

---

## 🔗 Ver También

- [Adding Interfaces](./interfaces.md) - Interfaces que usan estos schemas
- [Adding Types](./types.md) - Tipos de endpoints relacionados
- [Best Practices](./best-practices.md) - Mejores prácticas

