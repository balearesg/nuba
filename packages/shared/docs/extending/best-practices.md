# Extending - Best Practices

Mejores prácticas para extender el paquete `@balearesg/jad-shared` en tu proyecto.

## 🎯 Principios Fundamentales

### 1. No Modificar el Paquete Base

**✅ CORRECTO**: Crear tus propios archivos en tu proyecto

```typescript
// src/shared/interfaces/my-entity.ts
export interface IMyEntity {
  // Tu interfaz personalizada
}
```

**❌ INCORRECTO**: Modificar archivos del paquete `@balearesg/jad-shared`

```typescript
// NO HACER ESTO
// node_modules/@balearesg/jad-shared/src/interfaces/users.ts
```

### 2. Seguir Patrones del Paquete Base

Mantén consistencia con los patrones existentes:

- **Nombres**: `I{Entity}`, `ICreate{Entity}`, `IUpdate{Entity}`, `I{Entity}Filters`
- **Estructura**: Misma organización de carpetas
- **Tipos**: Mismos tipos base (string, number, Date, etc.)
- **Validación**: Usar Zod para schemas

### 3. Usar Tipos del Paquete Base

**✅ CORRECTO**: Importar y usar tipos del paquete base

```typescript
import { IUsers, IPagination } from '@balearesg/jad-shared';

export interface IMyEntity {
  userId: string;
  user?: IUsers;
}
```

**❌ INCORRECTO**: Redefinir tipos que ya existen

```typescript
// NO HACER ESTO
interface IUser {
  id: string;
  email: string;
  // ...
}
```

---

## 📁 Organización de Archivos

### Estructura Recomendada

```
src/shared/
├── interfaces/
│   ├── my-entity.ts
│   ├── repositories/
│   │   └── my-entity-repository.ts
│   └── index.ts
├── schemas/
│   ├── my-entity.schema.ts
│   └── index.ts
├── types/
│   └── my-entity/
│       ├── create.ts
│       ├── get-all.ts
│       ├── get-by-id.ts
│       ├── update.ts
│       ├── delete.ts
│       └── index.ts
└── index.ts
```

### Exportaciones Centralizadas

Crea un `index.ts` principal que exporte todo:

```typescript
// src/shared/index.ts
export * from './interfaces/index.js';
export * from './schemas/index.js';
export * from './types/index.js';
```

---

## 🔧 Convenciones de Nombres

### Interfaces

- **Base**: `I{Entity}` (singular, PascalCase)
- **Creación**: `ICreate{Entity}`
- **Actualización**: `IUpdate{Entity}`
- **Filtros**: `I{Entity}Filters`

### Schemas

- **Creación**: `create{Entity}Schema`
- **Actualización**: `update{Entity}Schema`
- **Query**: `get{Entity}QuerySchema`

### Types

- **Input**: `I{Action}{Entity}Input`
- **Output**: `I{Action}{Entity}Output`

Ejemplos:
- `ICreateProductsInput`, `ICreateProductsOutput`
- `IGetAllProductsInput`, `IGetAllProductsOutput`
- `IGetByIdProductsInput`, `IGetByIdProductsOutput`

---

## ✅ Type Safety

### Usar Tipos Estrictos

**✅ CORRECTO**:

```typescript
export interface IMyEntity {
  id: string;  // UUID
  price: number;  // Decimal
  active: boolean;
  timeCreated: Date;
}
```

**❌ INCORRECTO**:

```typescript
export interface IMyEntity {
  id: any;  // NO usar any
  price: string | number;  // Ser específico
  active?: boolean;  // Solo opcional si realmente lo es
}
```

### Validar con Zod

**✅ CORRECTO**:

```typescript
export const createMyEntitySchema = z.object({
  name: z.string().min(1),
  price: z.number().positive(),
  active: z.boolean().optional().default(true),
});
```

---

## 🔗 Relaciones con Entidades Base

### Extender Interfaces Existentes

```typescript
import { IUsers } from '@balearesg/jad-shared';

export interface IExtendedUser extends IUsers {
  customField: string;
}
```

### Usar Interfaces en Relaciones

```typescript
import { IUsers, IProfiles } from '@balearesg/jad-shared';

export interface IMyEntity {
  userId: string;
  profileId: string;
  
  // Datos anidados (opcional, viene de JOINs)
  user?: IUsers;
  profile?: IProfiles;
}
```

---

## 📝 Documentación

### JSDoc para Tipos Complejos

```typescript
/**
 * Product entity interface
 * 
 * @interface IProducts
 * @property {string} id - Unique identifier (UUID)
 * @property {string} name - Product name
 * @property {number} price - Product price (must be positive)
 * @property {number} stock - Available stock (must be non-negative)
 */
export interface IProducts {
  id: string;
  name: string;
  price: number;
  stock: number;
}
```

---

## 🧪 Testing

### Validar Schemas

```typescript
import { createMyEntitySchema } from '../shared/schemas/my-entity.schema';

describe('createMyEntitySchema', () => {
  it('should validate valid input', () => {
    const input = {
      name: 'Test',
      price: 10.99,
    };
    const result = createMyEntitySchema.safeParse(input);
    expect(result.success).toBe(true);
  });
  
  it('should reject invalid input', () => {
    const input = {
      name: '',  // Invalid: min length 1
      price: -10,  // Invalid: must be positive
    };
    const result = createMyEntitySchema.safeParse(input);
    expect(result.success).toBe(false);
  });
});
```

---

## ⚠️ Errores Comunes

### 1. Redefinir Tipos Existentes

**❌ INCORRECTO**:

```typescript
// Redefiniendo IPagination
interface IPagination {
  page: number;
  limit: number;
}
```

**✅ CORRECTO**:

```typescript
import { IPagination } from '@balearesg/jad-shared';
```

### 2. No Usar Transformaciones

**❌ INCORRECTO**:

```typescript
// En repository
const result = await pool.query('SELECT * FROM products');
return result.rows;  // No transformado
```

**✅ CORRECTO**:

```typescript
import { transformKeysToCamel } from '@balearesg/jad-backend/utils';

const result = await pool.query('SELECT * FROM products');
return result.rows.map(transformKeysToCamel);
```

### 3. Schemas Sin Validación Apropiada

**❌ INCORRECTO**:

```typescript
export const createMyEntitySchema = z.object({
  name: z.string(),  // Sin validación mínima
  price: z.number(),  // Sin validación positiva
});
```

**✅ CORRECTO**:

```typescript
export const createMyEntitySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  price: z.number().positive('Price must be positive'),
});
```

---

## 📋 Checklist de Extensión

Antes de usar tus tipos personalizados, verifica:

- [ ] Interfaces siguen convenciones de nombres
- [ ] Schemas tienen validaciones apropiadas
- [ ] Tipos de endpoints siguen el patrón estándar
- [ ] Repositorios implementan todos los métodos requeridos
- [ ] Exportaciones están centralizadas en `index.ts`
- [ ] Tipos del paquete base se reutilizan cuando es posible
- [ ] Documentación JSDoc agregada para tipos complejos
- [ ] Tests creados para schemas

---

## 🔗 Ver También

- [Adding Interfaces](./interfaces.md) - Guía para agregar interfaces
- [Adding Schemas](./schemas.md) - Guía para agregar schemas
- [Adding Types](./types.md) - Guía para agregar tipos
- [Adding Repositories](./repositories.md) - Guía para agregar repositorios
- [Consuming Guide](../consuming/getting-started.md) - Cómo consumir el paquete

