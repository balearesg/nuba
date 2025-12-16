# Extending - Adding Interfaces

Guía para agregar nuevas interfaces de entidades en tu proyecto.

## 📋 Estructura

Crea tus interfaces siguiendo la misma estructura que el paquete base:

```
src/shared/interfaces/
├── my-entity.ts
├── my-other-entity.ts
└── index.ts
```

---

## 🎯 Crear una Nueva Interfaz

### Paso 1: Definir la Interfaz Base

```typescript
// src/shared/interfaces/my-entity.ts
export interface IMyEntity {
  id: string;
  name: string;
  description?: string;
  active: boolean;
  timeCreated: Date;
  timeUpdated?: Date | null;
}
```

### Paso 2: Definir Interfaces de Creación y Actualización

```typescript
// src/shared/interfaces/my-entity.ts
export interface ICreateMyEntity {
  name: string;
  description?: string;
  active?: boolean;
}

export interface IUpdateMyEntity extends Partial<ICreateMyEntity> {}
```

### Paso 3: Definir Interface de Filtros (si aplica)

```typescript
// src/shared/interfaces/my-entity.ts
export interface IMyEntityFilters {
  name?: string;
  active?: boolean;
  search?: string;
}
```

### Paso 4: Exportar desde index.ts

```typescript
// src/shared/interfaces/index.ts
export * from './my-entity.js';
export * from './my-other-entity.js';
```

---

## 📝 Ejemplo Completo

```typescript
// src/shared/interfaces/products.ts
export interface IProducts {
  id: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  active: boolean;
  categoryId: string;
  timeCreated: Date;
  timeUpdated?: Date | null;
  
  // Nested data from JOINs (opcional)
  category?: {
    id: string;
    name: string;
  };
}

export interface ICreateProducts {
  name: string;
  description?: string;
  price: number;
  stock: number;
  active?: boolean;
  categoryId: string;
}

export interface IUpdateProducts extends Partial<ICreateProducts> {}

export interface IProductsFilters {
  name?: string;
  categoryId?: string;
  active?: boolean;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}
```

---

## 🔗 Relaciones con Entidades del Paquete Base

### Extender Interfaces Existentes

Si necesitas extender una interfaz del paquete base:

```typescript
import { IUsers } from '@balearesg/jad-shared';

export interface IExtendedUser extends IUsers {
  customField: string;
  anotherField?: number;
}
```

### Usar Interfaces del Paquete Base

```typescript
import { IUsers, IProfiles } from '@balearesg/jad-shared';

export interface IMyEntity {
  id: string;
  userId: string;
  user?: IUsers;  // Relación con usuario
  profile?: IProfiles;  // Relación con perfil
}
```

---

## 📋 Convenciones

### Nombres

- **Interfaz base**: `I{Entity}` (singular, PascalCase)
- **Creación**: `ICreate{Entity}`
- **Actualización**: `IUpdate{Entity}`
- **Filtros**: `I{Entity}Filters`

### Campos Comunes

- `id`: string (UUID)
- `timeCreated`: Date
- `timeUpdated`: Date | null (opcional)
- `active`: boolean (si aplica)

### Campos de Relación

Para datos anidados de JOINs:

```typescript
export interface IMyEntity {
  id: string;
  userId: string;
  
  // Datos anidados (opcional, viene de JOINs)
  user?: {
    id: string;
    names: string;
    email: string;
  };
}
```

---

## ✅ Checklist

- [ ] Interfaz base definida (`I{Entity}`)
- [ ] Interfaz de creación definida (`ICreate{Entity}`)
- [ ] Interfaz de actualización definida (`IUpdate{Entity}`)
- [ ] Interfaz de filtros definida (si aplica) (`I{Entity}Filters`)
- [ ] Campos comunes incluidos (id, timeCreated, etc.)
- [ ] Exportada desde `index.ts`
- [ ] Documentación JSDoc agregada (si es compleja)

---

## 🔗 Ver También

- [Adding Schemas](./schemas.md) - Crear schemas para estas interfaces
- [Adding Types](./types.md) - Crear tipos de endpoints
- [Best Practices](./best-practices.md) - Mejores prácticas

