# Extending - Adding Repositories

Guía para agregar nuevas interfaces de repositorios en tu proyecto.

## 📋 Estructura

Crea tus interfaces de repositorios siguiendo la misma estructura que el paquete base:

```
src/shared/interfaces/repositories/
├── my-entity-repository.ts
└── index.ts
```

---

## 🎯 Crear una Interface de Repositorio

### Paso 1: Definir la Interface

```typescript
// src/shared/interfaces/repositories/my-entity-repository.ts
import { IMyEntity, ICreateMyEntity, IUpdateMyEntity, IMyEntityFilters } from '../my-entity';
import { IPagination } from '@balearesg/jad-shared';

export interface IMyEntityRepository {
  findAll(filters?: IMyEntityFilters, pagination?: IPagination): Promise<IMyEntity[]>;
  findById(id: string): Promise<IMyEntity | null>;
  create(data: ICreateMyEntity): Promise<IMyEntity>;
  update(id: string, data: IUpdateMyEntity): Promise<IMyEntity>;
  delete(id: string): Promise<void>;
  count(filters?: IMyEntityFilters): Promise<number>;
}
```

### Paso 2: Exportar desde index.ts

```typescript
// src/shared/interfaces/repositories/index.ts
export * from './my-entity-repository.js';
```

---

## 📝 Ejemplo Completo

```typescript
// src/shared/interfaces/repositories/product-repository.ts
import { 
  IProducts, 
  ICreateProducts, 
  IUpdateProducts, 
  IProductsFilters 
} from '../products';
import { IPagination } from '@balearesg/jad-shared';

export interface IProductsRepository {
  findAll(filters?: IProductsFilters, pagination?: IPagination): Promise<IProducts[]>;
  findById(id: string): Promise<IProducts | null>;
  create(data: ICreateProducts): Promise<IProducts>;
  update(id: string, data: IUpdateProducts): Promise<IProducts>;
  delete(id: string): Promise<void>;
  count(filters?: IProductsFilters): Promise<number>;
}
```

---

## 💻 Implementación en Backend

### Implementar la Interface

```typescript
// src/modules/products/repositories/postgresql/postgresql-products-repository.ts
import { IProductsRepository } from '../../../../shared/interfaces/repositories/product-repository';
import { 
  IProducts, 
  ICreateProducts, 
  IUpdateProducts, 
  IProductsFilters 
} from '../../../../shared/interfaces/products';
import { IPagination } from '@balearesg/jad-shared';
import { getPostgresPool } from '@balearesg/jad-backend/database';
import { transformKeysToCamel, transformKeysToSnake } from '@balearesg/jad-backend/utils';
import { NotFoundError } from '@balearesg/jad-backend/core';

export class PostgreSQLProductsRepository implements IProductsRepository {
  async findAll(
    filters?: IProductsFilters, 
    pagination?: IPagination
  ): Promise<IProducts[]> {
    const pool = getPostgresPool();
    // Construir query con filtros y paginación
    const { whereClause, params } = this.buildWhereClause(filters);
    const { limit, offset } = this.buildPagination(pagination);
    
    const query = `
      SELECT * FROM products 
      ${whereClause} 
      ORDER BY time_created DESC 
      LIMIT $${params.length + 1} OFFSET $${params.length + 2}
    `;
    
    const result = await pool.query(query, [...params, limit, offset]);
    return result.rows.map(transformKeysToCamel) as IProducts[];
  }
  
  async findById(id: string): Promise<IProducts | null> {
    const pool = getPostgresPool();
    const result = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [id]
    );
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return transformKeysToCamel(result.rows[0]) as IProducts;
  }
  
  async create(data: ICreateProducts): Promise<IProducts> {
    const pool = getPostgresPool();
    const dbData = transformKeysToSnake(data);
    
    const result = await pool.query(
      `INSERT INTO products (name, description, price, stock, category_id, active) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING *`,
      [
        dbData.name,
        dbData.description,
        dbData.price,
        dbData.stock,
        dbData.category_id,
        dbData.active ?? true,
      ]
    );
    
    return transformKeysToCamel(result.rows[0]) as IProducts;
  }
  
  async update(id: string, data: IUpdateProducts): Promise<IProducts> {
    const pool = getPostgresPool();
    const dbData = transformKeysToSnake(data);
    
    const updates: string[] = [];
    const values: unknown[] = [];
    let paramIndex = 1;
    
    if (dbData.name !== undefined) {
      updates.push(`name = $${paramIndex++}`);
      values.push(dbData.name);
    }
    if (dbData.description !== undefined) {
      updates.push(`description = $${paramIndex++}`);
      values.push(dbData.description);
    }
    // ... más campos
    
    if (updates.length === 0) {
      return this.findById(id) as Promise<IProducts>;
    }
    
    values.push(id);
    const query = `
      UPDATE products 
      SET ${updates.join(', ')}, time_updated = NOW() 
      WHERE id = $${paramIndex} 
      RETURNING *
    `;
    
    const result = await pool.query(query, values);
    
    if (result.rows.length === 0) {
      throw new NotFoundError('Product not found');
    }
    
    return transformKeysToCamel(result.rows[0]) as IProducts;
  }
  
  async delete(id: string): Promise<void> {
    const pool = getPostgresPool();
    const result = await pool.query(
      'DELETE FROM products WHERE id = $1',
      [id]
    );
    
    if (result.rowCount === 0) {
      throw new NotFoundError('Product not found');
    }
  }
  
  async count(filters?: IProductsFilters): Promise<number> {
    const pool = getPostgresPool();
    const { whereClause, params } = this.buildWhereClause(filters);
    
    const query = `SELECT COUNT(*) as count FROM products ${whereClause}`;
    const result = await pool.query(query, params);
    
    return parseInt(result.rows[0].count, 10);
  }
  
  private buildWhereClause(filters?: IProductsFilters): {
    whereClause: string;
    params: unknown[];
  } {
    if (!filters || Object.keys(filters).length === 0) {
      return { whereClause: '', params: [] };
    }
    
    const conditions: string[] = [];
    const params: unknown[] = [];
    let paramIndex = 1;
    
    if (filters.name) {
      conditions.push(`name ILIKE $${paramIndex++}`);
      params.push(`%${filters.name}%`);
    }
    
    if (filters.active !== undefined) {
      conditions.push(`active = $${paramIndex++}`);
      params.push(filters.active);
    }
    
    // ... más filtros
    
    const whereClause = conditions.length > 0 
      ? `WHERE ${conditions.join(' AND ')}` 
      : '';
    
    return { whereClause, params };
  }
  
  private buildPagination(pagination?: IPagination): {
    limit: number;
    offset: number;
  } {
    const limit = pagination?.limit || 10;
    const page = pagination?.page || 1;
    const offset = (page - 1) * limit;
    
    return { limit, offset };
  }
}
```

---

## 🔗 Usar Interfaces del Paquete Base

### Extender Repositorios Existentes

Si necesitas extender funcionalidad de un repositorio del paquete base:

```typescript
import { IUsersRepository } from '@balearesg/jad-shared';

export interface IExtendedUsersRepository extends IUsersRepository {
  findByCustomField(field: string): Promise<IUsers[]>;
}
```

---

## ✅ Checklist

- [ ] Interface de repositorio definida (`I{Entity}Repository`)
- [ ] Método `findAll` con filtros y paginación
- [ ] Método `findById`
- [ ] Método `create`
- [ ] Método `update`
- [ ] Método `delete`
- [ ] Método `count`
- [ ] Exportada desde `index.ts`
- [ ] Implementación creada en backend

---

## 🔗 Ver También

- [Adding Interfaces](./interfaces.md) - Interfaces de entidades
- [Best Practices](./best-practices.md) - Mejores prácticas
- [API Repositories](../api/repositories.md) - Referencia de repositorios

