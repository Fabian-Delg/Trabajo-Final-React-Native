# Inventario Bolsas Plasticas - API

API REST para el control de inventario (insumos, productos y produccion) de la empresa del proyecto. Hecha en Node.js + Express + MySQL.

## Instalacion

1. Instalar dependencias
```
npm install
```

2. Crear la base de datos ejecutando sql/schema.sql en MySQL (por ejemplo desde MySQL Workbench o la consola de MySQL).

3. Copiar .env.example a .env y poner los datos de conexion y el JWT_SECRET.

4. Levantar el servidor
```
npm start
```

## Autenticacion

Primero hay que registrar un usuario y luego hacer login para obtener el token:

- POST /api/usuarios/registro -> nombre, email, password
- POST /api/usuarios/login -> email, password, devuelve el token

Para las demas rutas hay que mandar el header:
```
Authorization: Bearer <token>
```

## Endpoints

### Usuarios
GET /api/usuarios
GET /api/usuarios/:id
PUT /api/usuarios/:id
PATCH /api/usuarios/:id
DELETE /api/usuarios/:id

### Insumos
GET /api/insumos
GET /api/insumos/:id
POST /api/insumos -> nombre, cantidad_disponible, unidad_medida
PUT /api/insumos/:id
PATCH /api/insumos/:id
DELETE /api/insumos/:id

### Productos
GET /api/productos
GET /api/productos/:id
POST /api/productos -> nombre, precio, cantidad_disponible
PUT /api/productos/:id
PATCH /api/productos/:id
DELETE /api/productos/:id

### Produccion
GET /api/produccion
GET /api/produccion/:id
POST /api/produccion -> id_producto, id_insumo, cantidad_producida, fecha
PUT /api/produccion/:id
PATCH /api/produccion/:id
DELETE /api/produccion/:id

Al registrar una produccion, el sistema resta la cantidad_disponible del insumo usado y suma esa misma cantidad al stock del producto. Si no hay suficiente insumo, devuelve un error 400.