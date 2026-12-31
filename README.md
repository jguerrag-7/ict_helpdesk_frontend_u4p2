# J&G Mesa de Ayuda TI · Frontend · Práctica U4-P2

Proyecto base de la práctica U4-P2.

## Requisitos

- Node.js 24
- Servidor de la carpeta `servidor` en ejecución en `http://localhost:8000`, como indica su README

## Instalación

Descomprimir `inicio-U4P2.zip` y abrir una terminal en la carpeta `cliente`:

```bash
cp .env.example .env.local
npm install
```

## GitHub Codespaces

Si la computadora no puede ejecutar Docker Desktop, el servidor y el cliente se ejecutan en el mismo codespace. El servidor ya viene en el ZIP.

1. Subir el ZIP a un repositorio propio, crear el codespace y encender el servidor, como indica el README de la carpeta `servidor`.
2. En otra terminal, en la carpeta `cliente`, seguir los pasos de instalación desde `cp .env.example .env.local`.
3. Después de `npm run dev`, abrir el cliente desde la pestaña **Ports**, puerto 3000.

## Desarrollo

```bash
npm run dev
```

Abrir `http://localhost:3000`.

## Origen de las categorías

`CATEGORIES_ADAPTER` en `.env.local` elige el adaptador del puerto de categorías. Hay que reiniciar el cliente después de cambiarlo.

| Valor | Origen |
|---|---|
| `http` (por defecto) | API de Django |
| `memory` | Datos ficticios del propio cliente; los cambios se pierden al reiniciarlo |

El resto de los módulos usa siempre la API de Django. Con `memory` no se deben crear tickets, porque las categorías ficticias no existen en Django.

## Sesión

La sesión se guarda en cookies `httpOnly` que solo lee el servidor de Next.js. Los tokens no llegan al navegador.

| Dónde se necesita | Cómo se obtiene |
|---|---|
| Componente de servidor | `getCurrentProfile()` de `src/ui/session/server-session.ts` |
| Componente de cliente | `useSession()` de `src/ui/session/session-context.tsx` |

Las opciones del menú las envía el servidor desde `apps/core/menu.py`.

## Verificación

```bash
npm run lint
npx tsc --noEmit
```

## Producción

```bash
npm run build
npm run start
```

## Rutas

| Ruta |
|---|
| /login |
| /dashboard |
| /categories |
| /categories/new |
| /categories/{id}/edit |
| /priorities |
| /priorities/new |
| /priorities/{id}/edit |
| /tickets |
| /tickets/new |
| /tickets/{id} |
| /users |
| /users/new |
| /users/{id}/edit |
| /account/password |
