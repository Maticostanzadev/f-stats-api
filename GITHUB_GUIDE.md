# Guía para Subir a GitHub

## Paso 1: Inicializar Git

```bash
git init
```

## Paso 2: Agregar Archivos al Staging

```bash
git add .
```

## Paso 3: Verificar que .env NO esté incluido

```bash
git status
```

⚠️ **IMPORTANTE**: Verifica que `.env` NO aparezca en la lista. Si aparece, significa que tu `.gitignore` no está funcionando correctamente.

## Paso 4: Hacer el Primer Commit

```bash
git commit -m "Initial commit: Football Stats API setup

- Express server con middlewares de seguridad
- CORS, Helmet, Morgan, Compression configurados
- PostgreSQL + Sequelize configurado
- Estructura MVC + Services implementada
- Manejo de errores centralizado
- Hot-reload con Nodemon
- CRUD completo de Teams como ejemplo
- Documentación completa"
```

## Paso 5: Crear Repositorio en GitHub

1. Ve a https://github.com/new
2. Nombre del repositorio: `f-stats-api`
3. Descripción: "Football Stats API - Análisis de estadísticas de fútbol"
4. **NO** inicialices con README (ya lo tienes)
5. **NO** agregues .gitignore (ya lo tienes)
6. Click en "Create repository"

## Paso 6: Conectar tu Repo Local con GitHub

GitHub te mostrará estas instrucciones. Copia y ejecuta:

```bash
git remote add origin https://github.com/TU-USUARIO/f-stats-api.git
git branch -M main
git push -u origin main
```

O si usas SSH:

```bash
git remote add origin git@github.com:TU-USUARIO/f-stats-api.git
git branch -M main
git push -u origin main
```

## Paso 7: Configurar el Repositorio (Opcional pero Recomendado)

En GitHub:

1. **About**: Agrega descripción y topics
   - Description: "⚽ Football Stats API - Node.js, Express, PostgreSQL"
   - Topics: `nodejs`, `express`, `postgresql`, `sequelize`, `football`, `stats`, `api`

2. **Settings > General**:
   - Habilita "Issues" si quieres trackear tareas
   - Habilita "Discussions" si quieres que tu amigo pueda discutir features

3. **Settings > Branches**:
   - Considera proteger la rama `main`
   - Requiere Pull Request reviews para merges

## Paso 8: Invitar a tu Amigo como Colaborador

1. Ve a **Settings > Collaborators**
2. Click "Add people"
3. Ingresa el username de GitHub de tu amigo
4. Selecciona permisos (generalmente "Write" access es suficiente)
5. Envía la invitación

Tu amigo recibirá un email y podrá clonar el repo con:

```bash
git clone https://github.com/TU-USUARIO/f-stats-api.git
cd f-stats-api
npm install
cp .env.example .env
# Editar .env con sus credenciales locales
npm run db:migrate
npm run dev
```

## Workflow Recomendado para Colaboración

### Crear una Nueva Feature

```bash
# Actualizar main
git checkout main
git pull origin main

# Crear nueva rama
git checkout -b feature/nombre-feature

# Hacer cambios y commits
git add .
git commit -m "Descripción del cambio"

# Subir rama
git push origin feature/nombre-feature
```

### Crear Pull Request

1. Ve a GitHub
2. Verás un botón "Compare & pull request"
3. Describe los cambios
4. Asigna a tu amigo como reviewer
5. Espera el review y aprobación
6. Merge cuando esté aprobado

### Mantener tu Rama Actualizada

```bash
# Mientras trabajas en una feature
git checkout main
git pull origin main
git checkout feature/tu-feature
git merge main
# O usa rebase: git rebase main
```

## Tips Adicionales

### Ver el Estado del Repo

```bash
git status          # Ver archivos modificados
git log --oneline   # Ver historial de commits
git remote -v       # Ver remotes configurados
```

### Comandos Útiles

```bash
# Deshacer cambios no commiteados
git checkout -- archivo.js

# Ver diferencias
git diff

# Ver diferencias de archivos staged
git diff --staged

# Crear tag para releases
git tag -a v1.0.0 -m "Version 1.0.0"
git push origin v1.0.0
```

## Archivo .gitignore Importante

Ya está configurado, pero verifica que incluya:

```
node_modules/
.env
.env.local
*.log
.DS_Store
dist/
build/
coverage/
```

## Buenas Prácticas

✅ **DO:**
- Hacer commits pequeños y frecuentes
- Usar mensajes de commit descriptivos
- Crear branches para nuevas features
- Hacer Pull Requests para revisión
- Mantener `.env.example` actualizado
- Documentar cambios importantes en el README

❌ **DON'T:**
- NO subas archivos `.env` NUNCA
- NO hagas commit directo a `main` (usa branches)
- NO hagas commits de `node_modules`
- NO subas credenciales o API keys
- NO hagas commits enormes con muchos cambios

## Solución de Problemas

### Si accidentalmente commiteaste .env

```bash
# Remueve del tracking
git rm --cached .env

# Agrega al .gitignore si no está
echo ".env" >> .gitignore

# Commit el cambio
git add .gitignore
git commit -m "Remove .env from tracking"
git push
```

### Si olvidaste tu .gitignore

```bash
# Crea/edita .gitignore
nano .gitignore

# Remueve archivos trackeados que deberían ser ignorados
git rm -r --cached .
git add .
git commit -m "Fix .gitignore"
git push
```
