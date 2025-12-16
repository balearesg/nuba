# Documentación de Referencia - @balearesg/jad-shared

Este índice orquesta toda la documentación disponible para agentes de IA que consuman el paquete `@balearesg/jad-shared`.

## 🎯 Guía Rápida de Navegación

### ¿Qué necesitas hacer?

- **Implementar endpoints del backend en frontend** → 🎯 Ver [Frontend Implementation Guide](../../backend/docs/FRONTEND-IMPLEMENTATION.md)
- **Consumir el paquete en un proyecto nuevo** → Ver [Consuming Guide](./consuming/getting-started.md)
- **Extender el paquete con nuevas entidades** → Ver [Extending Guide](./extending.md)
- **Usar interfaces de entidades** → Ver [api/interfaces.md](./api/interfaces.md)
- **Usar schemas de validación** → Ver [api/schemas.md](./api/schemas.md)
- **Usar tipos de endpoints** → Ver [api/types.md](./api/types.md)
- **Implementar repositorios** → Ver [api/repositories.md](./api/repositories.md)
- **Trabajar con paginación** → Ver [api/pagination.md](./api/pagination.md)

---

## 📚 Estructura de Documentación

### 🚀 Inicio Rápido

- **[Frontend Implementation Guide](../../backend/docs/FRONTEND-IMPLEMENTATION.md)** - 🎯 **Guía completa para implementar endpoints del backend en frontend**
  - Uso completo del paquete `@balearesg/jad-shared`
  - Tipos, interfaces y schemas Zod
  - Ejemplos prácticos por módulo
  - Best practices y patrones recomendados

- **[Consuming Guide](./consuming/getting-started.md)** - Cómo consumir el paquete en proyectos nuevos
- **[Extending Guide](./extending.md)** - Cómo extender el paquete con nuevas interfaces y schemas
- **[README.md](../README.md)** - Documentación general del paquete

### 🔧 API Reference

#### Core

- **[interfaces.md](./api/interfaces.md)** - Interfaces de entidades (IUsers, IProfiles, etc.)
- **[schemas.md](./api/schemas.md)** - Schemas de validación Zod
- **[types.md](./api/types.md)** - Tipos de endpoints (Input/Output)
- **[repositories.md](./api/repositories.md)** - Interfaces de repositorios
- **[pagination.md](./api/pagination.md)** - Tipos y utilidades de paginación

### 🔨 Extending

- **[extending.md](./extending.md)** - Guía general de extensión
- **[interfaces.md](./extending/interfaces.md)** - Agregar nuevas interfaces
- **[schemas.md](./extending/schemas.md)** - Agregar nuevos schemas
- **[types.md](./extending/types.md)** - Agregar nuevos tipos de endpoints
- **[repositories.md](./extending/repositories.md)** - Agregar nuevas interfaces de repositorios
- **[best-practices.md](./extending/best-practices.md)** - Mejores prácticas

---

## 🔍 Búsqueda Rápida por Funcionalidad

### Entidades Principales

- `IUsers`, `ICreateUsers`, `IUpdateUsers` → [api/interfaces.md](./api/interfaces.md)
- `IProfiles`, `ICustomers`, `IModules` → [api/interfaces.md](./api/interfaces.md)
- `ISurveys`, `INotifications`, `IEmailTemplates` → [api/interfaces.md](./api/interfaces.md)

### Validación

- `createUserSchema`, `updateUserSchema` → [api/schemas.md](./api/schemas.md)
- `paginationSchema`, `uuidSchema` → [api/schemas.md](./api/schemas.md)

### Endpoints

- `ICreateUsersInput`, `ICreateUsersOutput` → [api/types.md](./api/types.md)
- `IGetAllUsersInput`, `IGetAllUsersOutput` → [api/types.md](./api/types.md)

### Repositorios

- `IUsersRepository` → [api/repositories.md](./api/repositories.md)
- `ICustomersRepository` → [api/repositories.md](./api/repositories.md)

### Paginación

- `IPagination`, `IPaginatedResponse` → [api/pagination.md](./api/pagination.md)
- `IStandardPaginatedResponse` → [api/pagination.md](./api/pagination.md)

---

## 📋 Checklist para Agentes de IA

### Frontend Implementation

Antes de implementar endpoints en frontend, verifica:

- ✅ ¿Implementas endpoints del backend? → Ver [Frontend Implementation Guide](../../backend/docs/FRONTEND-IMPLEMENTATION.md)
- ✅ ¿Conoces qué tipos usar? → Ver [api/interfaces.md](./api/interfaces.md) y [api/types.md](./api/types.md)
- ✅ ¿Necesitas validar inputs? → Ver [api/schemas.md](./api/schemas.md)
- ✅ ¿Trabajas con paginación? → Ver [api/pagination.md](./api/pagination.md)

### Extending Shared Package

Antes de crear código para extender el paquete, verifica:

- ✅ ¿Necesitas consumir el paquete? → Ver [consuming/getting-started.md](./consuming/getting-started.md)
- ✅ ¿Necesitas extender el paquete? → Ver [extending.md](./extending.md)
- ✅ ¿Necesitas tipos de entidades? → Ver [api/interfaces.md](./api/interfaces.md)
- ✅ ¿Necesitas validación? → Ver [api/schemas.md](./api/schemas.md)
- ✅ ¿Necesitas tipos de endpoints? → Ver [api/types.md](./api/types.md)
- ✅ ¿Necesitas implementar repositorios? → Ver [api/repositories.md](./api/repositories.md)
- ✅ ¿Necesitas paginación? → Ver [api/pagination.md](./api/pagination.md)

---

## 🎓 Orden Recomendado de Lectura

### Para Desarrollo Frontend (Consumir el Backend)

1. **[Frontend Implementation Guide](../../backend/docs/FRONTEND-IMPLEMENTATION.md)** - 🎯 Guía completa de implementación
2. Consultar [api/interfaces.md](./api/interfaces.md), [api/schemas.md](./api/schemas.md), y [api/types.md](./api/types.md) según necesites

### Para Extender el Paquete Shared

1. **[Consuming Guide](./consuming/getting-started.md)** - Entender cómo consumir el paquete
2. **[api/interfaces.md](./api/interfaces.md)** - Entender las interfaces de entidades
3. **[api/schemas.md](./api/schemas.md)** - Usar schemas de validación
4. **[api/types.md](./api/types.md)** - Usar tipos de endpoints
5. **[extending.md](./extending.md)** - Extender el paquete con nuevas entidades
6. **[api/repositories.md](./api/repositories.md)** - Implementar repositorios
7. **[api/pagination.md](./api/pagination.md)** - Trabajar con paginación

---

## 📝 Notas Importantes

- Todos los tipos están en TypeScript para type-safety
- Los schemas usan Zod para validación en runtime
- Los tipos de endpoints siguen un patrón consistente
- Las interfaces de repositorios definen contratos para implementaciones
- La paginación sigue estándares JSON:API

---

## 📋 Migración y Cambios

- **Version 3.0.6**: Documentación actualizada para reflejar la migración del frontend (v3.1.0)

## 🔗 Referencias Rápidas

- **Paquete NPM**: `@balearesg/jad-shared`
- **Versión Actual**: 3.0.6
- **Repositorio**: [GitHub](https://github.com/balearesg/jadmin3.0)
- **Frontend Implementation Guide**: 🎯 [FRONTEND-IMPLEMENTATION.md](../../backend/docs/FRONTEND-IMPLEMENTATION.md)
- **Backend Docs**: [backend/docs/INDEX.md](../../backend/docs/INDEX.md)
- **Frontend Docs**: Ver `jad/frontend/docs/INDEX.md`
