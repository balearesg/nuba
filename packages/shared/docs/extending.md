# Extending @balearesg/jad-shared

Esta guía explica cómo extender el paquete `@balearesg/jad-shared` agregando nuevas interfaces, schemas y tipos en tu proyecto.

## 📚 Documentación Segmentada

Esta guía está dividida en secciones específicas:

- **[Adding Interfaces](./extending/interfaces.md)** - Cómo agregar nuevas interfaces de entidades
- **[Adding Schemas](./extending/schemas.md)** - Cómo agregar nuevos schemas de validación
- **[Adding Types](./extending/types.md)** - Cómo agregar nuevos tipos de endpoints
- **[Adding Repositories](./extending/repositories.md)** - Cómo agregar nuevas interfaces de repositorios
- **[Best Practices](./extending/best-practices.md)** - Mejores prácticas para extender el paquete

---

## 🚀 Visión General

Cuando extiendes el paquete shared, puedes:

- ✅ Agregar nuevas interfaces de entidades para tu proyecto
- ✅ Crear schemas de validación personalizados
- ✅ Definir tipos de endpoints específicos
- ✅ Implementar interfaces de repositorios personalizadas
- ✅ Mantener compatibilidad con el paquete base

**Importante:** No necesitas modificar el paquete `@balearesg/jad-shared` directamente. Puedes crear tus propias interfaces y schemas en tu proyecto que extiendan o complementen los del paquete base.

---

## 📁 Estructura Recomendada

Para proyectos que extienden el paquete shared:

```
my-project/
├── src/
│   ├── shared/              # Tus tipos compartidos
│   │   ├── interfaces/
│   │   │   ├── my-entity.ts
│   │   │   └── index.ts
│   │   ├── schemas/
│   │   │   ├── my-entity.schema.ts
│   │   │   └── index.ts
│   │   ├── types/
│   │   │   └── my-entity/
│   │   │       ├── create.ts
│   │   │       ├── get-all.ts
│   │   │       └── index.ts
│   │   └── index.ts
│   └── ...
└── package.json
```

---

## 🎯 Flujo Rápido

### 1. Crear una Nueva Interfaz

```typescript
// src/shared/interfaces/my-entity.ts
export interface IMyEntity {
  id: string;
  name: string;
  description?: string;
  active: boolean;
  timeCreated: Date;
}

export interface ICreateMyEntity {
  name: string;
  description?: string;
  active?: boolean;
}

export interface IUpdateMyEntity extends Partial<ICreateMyEntity> {}
```

### 2. Crear Schemas de Validación

```typescript
// src/shared/schemas/my-entity.schema.ts
import { z } from 'zod';

export const createMyEntitySchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  active: z.boolean().optional().default(true),
});

export const updateMyEntitySchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  active: z.boolean().optional(),
});
```

### 3. Crear Tipos de Endpoints

```typescript
// src/shared/types/my-entity/create.ts
import { IMyEntity, ICreateMyEntity } from '../../interfaces/my-entity';

export interface ICreateMyEntityInput extends ICreateMyEntity {}

export interface ICreateMyEntityOutput {
  success: boolean;
  data: IMyEntity;
}
```

---

## 🔗 Referencias

- **[Adding Interfaces](./extending/interfaces.md)** - Guía detallada para agregar interfaces
- **[Adding Schemas](./extending/schemas.md)** - Guía detallada para agregar schemas
- **[Adding Types](./extending/types.md)** - Guía detallada para agregar tipos
- **[Adding Repositories](./extending/repositories.md)** - Guía detallada para agregar repositorios
- **[Best Practices](./extending/best-practices.md)** - Mejores prácticas

---

## ⚠️ Consideraciones Importantes

1. **No modificar el paquete base**: Crea tus propios archivos en tu proyecto
2. **Seguir patrones del paquete**: Mantén consistencia con los patrones existentes
3. **Type safety**: Usa TypeScript estrictamente
4. **Validación**: Usa Zod para schemas de validación
5. **Documentación**: Documenta tus tipos personalizados

---

## 📖 Ver También

- **[Consuming Guide](./consuming/getting-started.md)** - Cómo consumir el paquete
- **[API Reference](./api/)** - Referencia completa de la API
- **[INDEX.md](./INDEX.md)** - Índice completo de documentación

