# API - Interfaces

**Importación:** `@balearesg/jad-shared`

Interfaces TypeScript para todas las entidades del sistema.

## Core Entities

### IUsers

Interfaz para usuarios.

```typescript
import { IUsers, ICreateUsers, IUpdateUsers } from '@balearesg/jad-shared';

interface IUsers {
  id: string;
  email: string;
  names: string;
  lastNames?: string;
  active: boolean;
  // ... más campos
}
```

### IProfiles

Interfaz para perfiles/roles.

```typescript
import { IProfiles, ICreateProfiles, IUpdateProfiles } from '@balearesg/jad-shared';
```

### ICustomers

Interfaz para clientes.

```typescript
import { ICustomers, ICreateCustomers, IUpdateCustomers } from '@balearesg/jad-shared';
```

### IModules

Interfaz para módulos.

```typescript
import { IModules, ICreateModules, IUpdateModules } from '@balearesg/jad-shared';
```

### INotifications

Interfaz para notificaciones.

```typescript
import { INotifications, ICreateNotifications } from '@balearesg/jad-shared';
```

### IEmailTemplates

Interfaz para plantillas de email.

```typescript
import { IEmailTemplates, ICreateEmailTemplates, IUpdateEmailTemplates } from '@balearesg/jad-shared';
```

### ISurveys

Interfaz para encuestas.

```typescript
import { ISurveys, ICreateSurveys, IUpdateSurveys } from '@balearesg/jad-shared';
```

### IConversations

Interfaz para conversaciones.

```typescript
import { IConversations, IConversationMessage } from '@balearesg/jad-shared';
```

---

## Geographic Entities

### ICountries

Interfaz para países.

```typescript
import { ICountries } from '@balearesg/jad-shared';
```

### IProvinces

Interfaz para provincias.

```typescript
import { IProvinces } from '@balearesg/jad-shared';
```

### ILocalities

Interfaz para localidades.

```typescript
import { ILocalities } from '@balearesg/jad-shared';
```

---

## Other Entities

### ICouriers

Interfaz para mensajeros.

```typescript
import { ICouriers, ICreateCouriers, IUpdateCouriers } from '@balearesg/jad-shared';
```

### IEntityActions

Interfaz para acciones de entidades.

```typescript
import { IEntityActions } from '@balearesg/jad-shared';
```

### IWidgets

Interfaz para widgets.

```typescript
import { IWidgets, ICreateWidgets, IUpdateWidgets } from '@balearesg/jad-shared';
```

---

## Filter Interfaces

Cada entidad tiene una interfaz de filtros correspondiente:

```typescript
import { 
  IUsersFilters,
  IProfilesFilters,
  ICustomersFilters,
  // ... más
} from '@balearesg/jad-shared';
```

### Ejemplo: IUsersFilters

```typescript
interface IUsersFilters {
  /** General search term - searches across email, names, and lastNames */
  search?: string;
  /** Filter by user ID (exact match) */
  id?: string;
  /** Filter by app ID (exact match) */
  appId?: string;
  /** Filter by active status (exact match) */
  active?: boolean;
  /** Filter by email (partial match, case-insensitive) */
  email?: string;
  /** Filter by last names (partial match, case-insensitive) */
  lastNames?: string;
  /** Filter by names (partial match, case-insensitive) */
  names?: string;
  /** Filter by courier ID (exact match) */
  courierId?: string;
  /** Filter by customer profile - when true, returns only users with "customer" profile */
  customers?: boolean;
  /** Filter by profile names - accepts array of profile names or single string, returns users with at least one matching profile */
  profileNames?: string | string[];
}
```

---

## Auth Interfaces

### IAuthUser

Interfaz para usuario autenticado.

```typescript
import { IAuthUser } from '@balearesg/jad-shared';
```

### ILoginRequest, ILoginResponse

Interfaces para login.

```typescript
import { ILoginRequest, ILoginResponse } from '@balearesg/jad-shared';
```

---

## Ver También

- [Schemas API](./schemas.md) - Schemas de validación
- [Types API](./types.md) - Tipos de endpoints
- [Repositories API](./repositories.md) - Interfaces de repositorios

