# Project Structure

```
f-stats-api/
├── config/                 # Configuration files
│   └── config.js          # Database configuration
│
├── migrations/            # Database migrations
│   └── 20260220222423-create-team.js
│
├── models/                # Sequelize models
│   ├── index.js          # Model loader
│   └── team.js           # Team model
│
├── seeders/               # Database seeders
│
├── src/                   # Application source code
│   ├── controllers/       # Request handlers
│   │   └── teams.controller.js
│   │
│   ├── middlewares/       # Custom middlewares
│   │   ├── asyncHandler.js    # Async error wrapper
│   │   ├── errorHandler.js    # Global error handler
│   │   └── notFound.js        # 404 handler
│   │
│   ├── routes/            # API routes
│   │   ├── index.js           # Main router
│   │   └── teams.routes.js    # Teams routes
│   │
│   ├── services/          # Business logic
│   │   └── teams.service.js
│   │
│   ├── utils/             # Utilities and helpers
│   │   ├── ApiResponse.js     # Response formatter
│   │   ├── AppError.js        # Custom error class
│   │   ├── constants.js       # Constants
│   │   ├── logger.js          # Logging utility
│   │   └── index.js           # Utils barrel export
│   │
│   └── server.js          # Application entry point
│
├── .env                   # Environment variables (not in git)
├── .env.example          # Environment variables template
├── .gitignore            # Git ignore rules
├── nodemon.json          # Nodemon configuration
├── package.json          # Dependencies and scripts
├── API_EXAMPLES.md       # API usage examples
└── README.md             # Project documentation
```

## Architecture Pattern: MVC + Services

### Flow
```
Request → Router → Controller → Service → Model → Database
                      ↓
                  Response
```

### Layers

1. **Routes** (`src/routes/`)
   - Define API endpoints
   - Map HTTP methods to controllers
   - Apply route-specific middleware

2. **Controllers** (`src/controllers/`)
   - Handle HTTP requests/responsibilidades
   - Validate input (basic validation)
   - Call services
   - Format responses using ApiResponse

3. **Services** (`src/services/`)
   - Business logic
   - Data manipulation
   - Complex queries
   - Interact with models

4. **Models** (`models/`)
   - Database schema
   - Sequelize model definitions
   - Associations

5. **Middlewares** (`src/middlewares/`)
   - Request preprocessing
   - Error handling
   - Authentication (to be added)
   - Validation (to be added)

6. **Utils** (`src/utils/`)
   - Helper functions
   - Constants
   - Shared utilities

## Adding a New Entity

Example: Adding "Matches"

### 1. Create Migration
```bash
npx sequelize-cli model:generate --name Match --attributes teamHomeId:integer,teamAwayId:integer,scoreHome:integer,scoreAway:integer,date:date
```

### 2. Create Service
`src/services/matches.service.js`
```javascript
const { Match } = require('../../models');

class MatchService {
  static async getAllMatches() {
    return await Match.findAll();
  }
  // ... more methods
}

module.exports = MatchService;
```

### 3. Create Controller
`src/controllers/matches.controller.js`
```javascript
const MatchService = require('../services/matches.service');
const { ApiResponse } = require('../utils');

class MatchController {
  static async getAll(req, res) {
    const matches = await MatchService.getAllMatches();
    ApiResponse.success(res, matches);
  }
  // ... more methods
}

module.exports = MatchController;
```

### 4. Create Routes
`src/routes/matches.routes.js`
```javascript
const express = require('express');
const router = express.Router();
const asyncHandler = require('../middlewares/asyncHandler');
const MatchController = require('../controllers/matches.controller');

router.get('/', asyncHandler(MatchController.getAll));

module.exports = router;
```

### 5. Register Routes
In `src/routes/index.js`:
```javascript
const matchesRoutes = require('./matches.routes');
router.use('/matches', matchesRoutes);
```

## Best Practices

✅ **DO:**
- Use `asyncHandler` for all async route handlers
- Throw `AppError` for expected errors
- Put business logic in services, not controllers
- Use `ApiResponse` for consistent responses
- Log important actions with `Logger`

❌ **DON'T:**
- Don't put business logic in controllers
- Don't use try-catch in every controller (use asyncHandler)
- Don't access models directly from controllers
- Don't expose raw database errors to clients
