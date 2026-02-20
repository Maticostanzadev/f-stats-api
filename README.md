# ⚽ Football Stats API

API para análisis de estadísticas de partidos de fútbol. Obtiene datos de APIs públicas y web scraping cuando sea necesario.

## 🚀 Tecnologías

- **Node.js** + **Express** - Backend framework
- **PostgreSQL** - Base de datos
- **Sequelize** - ORM
- **CORS** - Cross-Origin Resource Sharing
- **Helmet** - Seguridad HTTP headers
- **Morgan** - HTTP request logger
- **Compression** - Compresión gzip
- **dotenv** - Variables de entorno

## 📋 Prerrequisitos

- Node.js (v18 o superior)
- PostgreSQL (v14 o superior)
- npm o yarn

## 🔧 Instalación

1. Clonar el repositorio:
```bash
git clone <tu-repo-url>
cd f-stats-api
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de base de datos:
```env
# Server
NODE_ENV=development
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=f-stats-local
DB_USER=tu_usuario
DB_PASSWORD=tu_password

# CORS
CORS_ORIGIN=http://localhost:3000,http://localhost:5173

# API
API_PREFIX=/api/v1
```

4. Crear la base de datos:
```bash
createdb f-stats-local
```

5. Ejecutar migraciones:
```bash
npm run db:migrate
```

## 🏃‍♂️ Uso

### Desarrollo (con hot-reload)
```bash
npm run dev
```

### Producción
```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 📝 Scripts Disponibles

- `npm start` - Iniciar servidor en producción
- `npm run dev` - Iniciar servidor en modo desarrollo con nodemon (auto-reload)
- `npm run db:migrate` - Ejecutar migraciones pendientes
- `npm run db:migrate:undo` - Revertir última migración
- `npm run db:seed` - Ejecutar seeders

## 📁 Estructura del Proyecto

```
f-stats-api/
├── src/
│   ├── controllers/     # Controladores HTTP
│   ├── services/        # Lógica de negocio
│   ├── routes/          # Definición de rutas
│   ├── middlewares/     # Middlewares personalizados
│   ├── utils/           # Utilidades y helpers
│   └── server.js        # Punto de entrada
├── models/              # Modelos Sequelize
├── migrations/          # Migraciones de DB
├── config/              # Configuración
└── seeders/             # Seeds de datos
```

Para más detalles, ver [STRUCTURE.md](STRUCTURE.md)

## 🔌 API Endpoints

### Health Check
```
GET /health
```

### API Info
```
GET /api/v1
```

### Teams
```
GET    /api/v1/teams       # Listar todos
GET    /api/v1/teams/:id   # Ver uno
POST   /api/v1/teams       # Crear
PUT    /api/v1/teams/:id   # Actualizar
DELETE /api/v1/teams/:id   # Eliminar
```

Para más ejemplos, ver [API_EXAMPLES.md](API_EXAMPLES.md)

## ✨ Características

✅ **Configuración completa**
- Hot-reload con Nodemon
- CORS configurado
- Seguridad con Helmet
- Logging HTTP con Morgan
- Compresión gzip
- Manejo centralizado de errores
- Respuestas estandarizadas

✅ **Arquitectura escalable**
- Patrón MVC + Services
- Separación de responsabilidades
- Middleware reutilizable
- Código bien organizado

✅ **Listo para desarrollo**
- Ejemplos funcionales de CRUD
- Utilidades helper incluidas
- Documentación completa
- Buenas prácticas aplicadas

## 🛠️ Configuración Completada

- [x] Express server con middlewares de seguridad
- [x] CORS configurado
- [x] Nodemon con hot-reload
- [x] PostgreSQL + Sequelize
- [x] Manejo de errores centralizado
- [x] Logging estructurado
- [x] Estructura de carpetas MVC
- [x] Ejemplos de CRUD completos
- [x] Variables de entorno
- [x] Git configurado (.gitignore)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

ISC

## 🔜 Próximos Pasos

- [ ] Integrar APIs de estadísticas de fútbol
- [ ] Implementar web scraping
- [ ] Crear modelos para partidos, jugadores, estadísticas
- [ ] Agregar autenticación JWT
- [ ] Implementar validación de requests
- [ ] Agregar caché (Redis)
- [ ] Implementar tests (Jest)
- [ ] Documentación con Swagger

