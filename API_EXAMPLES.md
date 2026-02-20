# API Examples

Este archivo contiene ejemplos de cómo usar la API.

## Base URL
```
http://localhost:3000/api/v1
```

## Endpoints

### Health Check
```bash
curl http://localhost:3000/health
```

### API Info
```bash
curl http://localhost:3000/api/v1
```

---

## Teams

### Get All Teams
```bash
curl http://localhost:3000/api/v1/teams
```

### Get All Teams (with pagination)
```bash
curl "http://localhost:3000/api/v1/teams?page=1&limit=10"
```

### Get All Teams (with search)
```bash
curl "http://localhost:3000/api/v1/teams?search=barcelona"
```

### Get Team by ID
```bash
curl http://localhost:3000/api/v1/teams/1
```

### Create Team
```bash
curl -X POST http://localhost:3000/api/v1/teams \
  -H "Content-Type: application/json" \
  -d '{"name": "Barcelona FC"}'
```

### Update Team
```bash
curl -X PUT http://localhost:3000/api/v1/teams/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "FC Barcelona"}'
```

### Delete Team
```bash
curl -X DELETE http://localhost:3000/api/v1/teams/1
```

---

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Teams retrieved successfully",
  "data": []
}
```

### Error Response
```json
{
  "success": false,
  "message": "Team not found"
}
```

### Paginated Response
```json
{
  "success": true,
  "message": "Teams retrieved successfully",
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 0,
    "totalPages": 0
  }
}
```
