# Postman - CRUD Collections

Archivos de Postman para probar los CRUD del proyecto NestJS + TypeORM.

## Archivos incluidos

### Productos CRUD

- `productos-crud-collection.json` - Colección con todos los endpoints del CRUD de productos
- `nest-typeorm-environment.json` - Variables de entorno para productos

### Fabricantes CRUD

- `fabricantes-crud-collection.json` - Colección con todos los endpoints del CRUD de fabricantes
- `fabricantes-environment.json` - Variables de entorno para fabricantes

## Uso

1. Importar los archivos correspondientes en Postman
2. Seleccionar el entorno apropiado ("NestJS TypeORM Environment" o "NestJS TypeORM Fabricantes Environment")
3. Asegurarse de que el servidor esté corriendo (`npm run start:dev`)

## CRUD de Productos

### Endpoints disponibles

| Método | Endpoint       | Descripción             |
| ------ | -------------- | ----------------------- |
| POST   | /productos     | Crear producto          |
| GET    | /productos     | Listar productos        |
| GET    | /productos/:id | Obtener producto por ID |
| PATCH  | /productos/:id | Actualizar producto     |
| DELETE | /productos/:id | Eliminar producto       |

### Datos de ejemplo

**Crear Producto:**

```json
{
  "nombre": "Teclado mecánico RGB",
  "precio": 79.99,
  "stock": 25,
  "fabricanteId": 1
}
```

**Actualizar Producto (campos opcionales):**

```json
{
  "precio": 69.99,
  "stock": 30
}
```

## CRUD de Fabricantes

### Endpoints disponibles

| Método | Endpoint                               | Descripción                      |
| ------ | -------------------------------------- | -------------------------------- |
| POST   | /fabricantes                           | Crear fabricante                 |
| GET    | /fabricantes                           | Listar fabricantes               |
| GET    | /fabricantes/:id                       | Obtener fabricante por ID        |
| GET    | /fabricantes/:id?includeProductos=true | Obtener fabricante con productos |
| PATCH  | /fabricantes/:id                       | Actualizar fabricante            |
| DELETE | /fabricantes/:id                       | Eliminar fabricante              |

### Datos de ejemplo

**Crear Fabricante:**

```json
{
  "nombre": "TechCorp Industries",
  "pais": "España"
}
```

**Crear Fabricante (sin país):**

```json
{
  "nombre": "Global Electronics"
}
```

**Actualizar Fabricante (campos opcionales):**

```json
{
  "pais": "Estados Unidos"
}
```

**Actualizar Producto (campos opcionales):**

```json
{
  "precio": 69.99,
  "stock": 30
}
```
