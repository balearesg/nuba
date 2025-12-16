# Server Actions - OBSOLETO

⚠️ **ADVERTENCIA**: Estos Server Actions están obsoletos y ya no se usan en la aplicación.

La aplicación ha migrado a una arquitectura Client-Side donde:
- Todas las llamadas al backend se hacen desde el navegador (Client Components)
- Las cookies httpOnly son manejadas por el backend automáticamente
- Los hooks personalizados (`hooks/useAuth.ts`, `hooks/useCode.ts`, etc.) reemplazan estos Server Actions

## Archivos Obsoletos

- `app/actions/auth.ts` - Reemplazado por `hooks/useAuth.ts` y `lib/api/auth-browser.ts`
- `app/actions/books.ts` - Reemplazado por `hooks/useCode.ts` y `lib/api/codes-browser.ts`

## Migración

Si necesitas usar funcionalidades de autenticación o creación de códigos, usa los hooks correspondientes:

```typescript
// En lugar de usar Server Actions:
import { loginAction } from '@/app/actions/auth';

// Usa hooks:
import { useAuth } from '@/hooks/useAuth';
import { useCreateCode } from '@/hooks/useCode';

function MyComponent() {
  const { login } = useAuth();
  const { createCode } = useCreateCode();
  
  // Usar login() y createCode() directamente
}
```

## Notas

- Estos archivos se mantienen temporalmente para referencia, pero pueden ser eliminados en el futuro.
- No crear nuevos Server Actions. Usar la arquitectura Client-Side con hooks.

