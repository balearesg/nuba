# Extending - Adding Types

Guía para agregar nuevos tipos de endpoints (Input/Output) en tu proyecto.

## 📋 Estructura

Crea tus tipos siguiendo la misma estructura que el paquete base:

```
src/shared/types/
└── my-entity/
    ├── create.ts
    ├── get-all.ts
    ├── get-by-id.ts
    ├── update.ts
    ├── delete.ts
    └── index.ts
```

---

## 🎯 Crear Tipos para un Endpoint

### Create Endpoint

```typescript
// src/shared/types/my-entity/create.ts
import { IMyEntity, ICreateMyEntity } from '../../interfaces/my-entity';

export interface ICreateMyEntityInput extends ICreateMyEntity {}

export interface ICreateMyEntityOutput {
  success: boolean;
  data: IMyEntity;
}
```

### Get All Endpoint

```typescript
// src/shared/types/my-entity/get-all.ts
import { IMyEntity, IMyEntityFilters } from '../../interfaces/my-entity';
import { IPagination, IPaginationLinks, IPaginationMeta } from '@balearesg/jad-shared';

export interface IGetAllMyEntityInput extends IMyEntityFilters, IPagination {}

export interface IGetAllMyEntityOutput {
  status: boolean;
  data: IMyEntity[];
  links: IPaginationLinks;
  meta: IPaginationMeta;
}
```

### Get By ID Endpoint

```typescript
// src/shared/types/my-entity/get-by-id.ts
import { IMyEntity } from '../../interfaces/my-entity';

export interface IGetByIdMyEntityInput {
  id: string; // UUID
}

export interface IGetByIdMyEntityOutput {
  status: boolean;
  data: IMyEntity;
}
```

### Update Endpoint

```typescript
// src/shared/types/my-entity/update.ts
import { IMyEntity, IUpdateMyEntity } from '../../interfaces/my-entity';

export interface IUpdateMyEntityInput extends IUpdateMyEntity {}

export interface IUpdateMyEntityOutput {
  status: boolean;
  data: IMyEntity;
}
```

### Delete Endpoint

```typescript
// src/shared/types/my-entity/delete.ts
export interface IDeleteMyEntityInput {
  id: string; // UUID
}

export interface IDeleteMyEntityOutput {
  status: boolean;
  message?: string;
}
```

### Exportar desde index.ts

```typescript
// src/shared/types/my-entity/index.ts
export * from './create.js';
export * from './get-all.js';
export * from './get-by-id.js';
export * from './update.js';
export * from './delete.js';
```

---

## 📝 Ejemplo Completo

```typescript
// src/shared/types/products/create.ts
import { IProducts, ICreateProducts } from '../../interfaces/products';

export interface ICreateProductsInput extends ICreateProducts {}

export interface ICreateProductsOutput {
  success: boolean;
  data: IProducts;
}
```

```typescript
// src/shared/types/products/get-all.ts
import { IProducts, IProductsFilters } from '../../interfaces/products';
import { IPagination, IPaginationLinks, IPaginationMeta } from '@balearesg/jad-shared';

export interface IGetAllProductsInput extends IProductsFilters, IPagination {}

export interface IGetAllProductsOutput {
  status: boolean;
  data: IProducts[];
  links: IPaginationLinks;
  meta: IPaginationMeta;
}
```

---

## 💻 Uso en Backend

### Controller

```typescript
import { ICreateMyEntityInput, ICreateMyEntityOutput } from '../shared/types/my-entity/create';

create = asyncHandler(async (req: IAuthRequest, res: Response) => {
  const input = req.body as ICreateMyEntityInput;
  const entity = await this.service.create(input);
  
  const output: ICreateMyEntityOutput = {
    success: true,
    data: entity,
  };
  
  res.status(201).json(output);
});
```

### Service

```typescript
import { ICreateMyEntityInput } from '../shared/types/my-entity/create';
import { IMyEntity } from '../shared/interfaces/my-entity';

async create(input: ICreateMyEntityInput): Promise<IMyEntity> {
  // Validar input
  // Lógica de negocio
  return await this.repository.create(input);
}
```

---

## 💻 Uso en Frontend

### Service

```typescript
import { IGetAllMyEntityInput, IGetAllMyEntityOutput } from '../shared/types/my-entity/get-all';

async function getMyEntities(input: IGetAllMyEntityInput): Promise<IGetAllMyEntityOutput> {
  const response = await apiService.get('/my-entities', { params: input });
  return response.data;
}
```

### Component

```typescript
import { IMyEntity } from '../shared/interfaces/my-entity';
import { IGetAllMyEntityInput } from '../shared/types/my-entity/get-all';

const [entities, setEntities] = useState<IMyEntity[]>([]);

const loadEntities = async (input: IGetAllMyEntityInput) => {
  const result = await getMyEntities(input);
  setEntities(result.data);
};
```

---

## 🔗 Usar Tipos del Paquete Base

### Importar Tipos de Paginación

```typescript
import { IPagination, IPaginationLinks, IPaginationMeta } from '@balearesg/jad-shared';
```

### Extender Tipos Existentes

```typescript
import { IUsers } from '@balearesg/jad-shared';

export interface IMyEntityWithUser extends IMyEntity {
  user: IUsers;
}
```

---

## ✅ Checklist

- [ ] Tipos de create definidos (`ICreate{Entity}Input`, `ICreate{Entity}Output`)
- [ ] Tipos de get-all definidos (`IGetAll{Entity}Input`, `IGetAll{Entity}Output`)
- [ ] Tipos de get-by-id definidos (`IGetById{Entity}Input`, `IGetById{Entity}Output`)
- [ ] Tipos de update definidos (`IUpdate{Entity}Input`, `IUpdate{Entity}Output`)
- [ ] Tipos de delete definidos (`IDelete{Entity}Input`, `IDelete{Entity}Output`)
- [ ] Exportados desde `index.ts`
- [ ] Usados en controllers y services

---

## 🔗 Ver También

- [Adding Interfaces](./interfaces.md) - Interfaces que usan estos tipos
- [Adding Schemas](./schemas.md) - Schemas relacionados
- [Best Practices](./best-practices.md) - Mejores prácticas

