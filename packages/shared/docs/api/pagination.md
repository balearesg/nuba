# API - Pagination

**Importación:** `@balearesg/jad-shared`

Tipos e interfaces para paginación estándar.

## IPagination

Parámetros de paginación para requests.

```typescript
import { IPagination } from '@balearesg/jad-shared';

interface IPagination {
  page?: number;
  limit?: number;
  skip?: number;
  sort?: string | Record<string, 1 | -1>;
}
```

### Uso

```typescript
const pagination: IPagination = {
  page: 1,
  limit: 10,
  sort: 'timeCreated DESC',
};
```

---

## IPaginatedResponse

Respuesta paginada (formato legacy).

```typescript
import { IPaginatedResponse } from '@balearesg/jad-shared';

interface IPaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

---

## IStandardPaginatedResponse

Respuesta paginada estándar (JSON:API compatible).

```typescript
import { IStandardPaginatedResponse } from '@balearesg/jad-shared';

interface IStandardPaginatedResponse<T> {
  status: boolean;
  data: T[];
  links: IPaginationLinks;
  meta: IPaginationMeta;
  warnings?: string[];
}
```

### Estructura

```typescript
{
  status: true,
  data: [...],
  links: {
    first: "/api/v1/users?page=1&limit=10",
    last: "/api/v1/users?page=10&limit=10",
    prev: null,
    next: "/api/v1/users?page=2&limit=10"
  },
  meta: {
    total: 100,
    page: 1,
    limit: 10,
    total_pages: 10,
    has_next: true,
    has_prev: false
  }
}
```

---

## IPaginationLinks

Enlaces de navegación para paginación.

```typescript
import { IPaginationLinks } from '@balearesg/jad-shared';

interface IPaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}
```

---

## IPaginationMeta

Metadatos de paginación.

```typescript
import { IPaginationMeta } from '@balearesg/jad-shared';

interface IPaginationMeta {
  total: number;
  page: number;
  limit: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}
```

---

## Uso en Backend

### Service

```typescript
import { IPagination, IStandardPaginatedResponse } from '@balearesg/jad-shared';

async getAll(
  filters: IUsersFilters,
  pagination: IPagination
): Promise<IStandardPaginatedResponse<IUsers>> {
  const data = await this.repository.findAll(filters, pagination);
  const total = await this.repository.count(filters);
  
  return buildStandardPaginatedResponse(data, total, pagination, req);
}
```

---

## Uso en Frontend

### Service

```typescript
import { IPagination, IStandardPaginatedResponse } from '@balearesg/jad-shared';
import { IUsers } from '@balearesg/jad-shared';

async function getUsers(
  filters: IUsersFilters,
  pagination: IPagination
): Promise<IStandardPaginatedResponse<IUsers>> {
  const response = await apiService.get('/users', {
    params: { ...filters, ...pagination },
  });
  return response.data;
}
```

### Component

```typescript
import { IStandardPaginatedResponse } from '@balearesg/jad-shared';
import { IUsers } from '@balearesg/jad-shared';

const [response, setResponse] = useState<IStandardPaginatedResponse<IUsers>>();

const loadUsers = async (page: number) => {
  const result = await getUsers({}, { page, limit: 10 });
  setResponse(result);
};
```

---

## Ver También

- [Types API](./types.md) - Tipos de endpoints (incluyen paginación)
- [Interfaces API](./interfaces.md) - Interfaces de entidades
- [Consuming Guide](../consuming/getting-started.md) - Uso en proyectos nuevos

