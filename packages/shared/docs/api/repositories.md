# API - Repositories

**Importación:** `@balearesg/jad-shared`

Interfaces de repositorios que definen contratos para implementaciones de acceso a datos.

## Estructura

Las interfaces de repositorios están en `interfaces/repositories/`:

```
interfaces/repositories/
├── user-repository.ts
├── customer-repository.ts
├── profile-repository.ts
└── ...
```

---

## Patrón de Repositorio

Cada repositorio define métodos estándar:

```typescript
interface IUsersRepository {
  findAll(filters?: IUsersFilters, pagination?: IPagination): Promise<IUsers[]>;
  findById(id: string): Promise<IUsers | null>;
  create(data: ICreateUsers): Promise<IUsers>;
  update(id: string, data: IUpdateUsers): Promise<IUsers>;
  delete(id: string): Promise<void>;
  count(filters?: IUsersFilters): Promise<number>;
}
```

---

## Repositorios Disponibles

### IUsersRepository

```typescript
import { IUsersRepository } from '@balearesg/jad-shared';

class PostgreSQLUsersRepository implements IUsersRepository {
  async findAll(filters?: IUsersFilters, pagination?: IPagination): Promise<IUsers[]> {
    // Implementación
  }
  
  async findById(id: string): Promise<IUsers | null> {
    // Implementación
  }
  
  // ... más métodos
}
```

### ICustomersRepository

```typescript
import { ICustomersRepository } from '@balearesg/jad-shared';
```

### IProfilesRepository

```typescript
import { IProfilesRepository } from '@balearesg/jad-shared';
```

### Otros Repositorios

- `IModulesRepository`
- `INotificationsRepository`
- `IEmailTemplatesRepository`
- `ISurveysRepository`
- `ICouriersRepository`
- etc.

---

## Implementación en Backend

### Ejemplo Completo

```typescript
import { IUsersRepository, IUsers, ICreateUsers, IUpdateUsers, IUsersFilters } from '@balearesg/jad-shared';
import { getPostgresPool } from '@balearesg/jad-backend/database';
import { transformKeysToCamel, transformKeysToSnake } from '@balearesg/jad-backend/utils';

export class PostgreSQLUsersRepository implements IUsersRepository {
  async findAll(filters?: IUsersFilters, pagination?: IPagination): Promise<IUsers[]> {
    const pool = getPostgresPool();
    // Construir query con filtros y paginación
    const result = await pool.query(query, params);
    return result.rows.map(transformKeysToCamel) as IUsers[];
  }
  
  async findById(id: string): Promise<IUsers | null> {
    const pool = getPostgresPool();
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return transformKeysToCamel(result.rows[0]) as IUsers;
  }
  
  async create(data: ICreateUsers): Promise<IUsers> {
    const pool = getPostgresPool();
    const dbData = transformKeysToSnake(data);
    const result = await pool.query(
      'INSERT INTO users (email, names) VALUES ($1, $2) RETURNING *',
      [dbData.email, dbData.names]
    );
    return transformKeysToCamel(result.rows[0]) as IUsers;
  }
  
  async update(id: string, data: IUpdateUsers): Promise<IUsers> {
    // Implementación similar
  }
  
  async delete(id: string): Promise<void> {
    const pool = getPostgresPool();
    await pool.query('DELETE FROM users WHERE id = $1', [id]);
  }
  
  async count(filters?: IUsersFilters): Promise<number> {
    const pool = getPostgresPool();
    // Construir query COUNT con filtros
    const result = await pool.query(countQuery, params);
    return parseInt(result.rows[0].count, 10);
  }
}
```

---

## Métodos Estándar

### findAll

Obtiene todos los registros con filtros y paginación opcionales.

```typescript
findAll(filters?: IFilters, pagination?: IPagination): Promise<IEntity[]>
```

### findById

Obtiene un registro por ID.

```typescript
findById(id: string): Promise<IEntity | null>
```

### create

Crea un nuevo registro.

```typescript
create(data: ICreateEntity): Promise<IEntity>
```

### update

Actualiza un registro existente.

```typescript
update(id: string, data: IUpdateEntity): Promise<IEntity>
```

### delete

Elimina un registro.

```typescript
delete(id: string): Promise<void>
```

### count

Cuenta registros con filtros opcionales.

```typescript
count(filters?: IFilters): Promise<number>
```

---

## Ver También

- [Interfaces API](./interfaces.md) - Interfaces de entidades
- [Pagination API](./pagination.md) - Tipos de paginación
- [Consuming Guide](../consuming/getting-started.md) - Uso en proyectos nuevos

