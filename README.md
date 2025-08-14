# Orixont Backend

Node.js backend for Orixont project with Express.js, Sequelize ORM, and PostgreSQL.

## Project Structure

src/
├── api/
│ ├── controllers/ # Request handlers
│ ├── routes/ # API route definitions
│ └── middlewares/ # Custom middleware
├── core/
│ ├── companies/ # Company business logic
│ ├── stores/ # Store business logic
│ ├── users/ # User business logic
│ └── constants/ # Application constants
├── db/
│ ├── models/ # Sequelize models
│ ├── repositories/ # Data access layer
│ └── migrations/ # Database migrations
├── utils/ # Utility functions
└── tests/ # Test files


## Features

- ✅ **Code Quality**: ESLint + Prettier with strict naming rules
- ✅ **Git Hooks**: Husky + lint-staged for automated checks
- ✅ **Architecture**: Clean Architecture with separation of concerns
- ✅ **Database**: Sequelize ORM with PostgreSQL
- ✅ **Constants**: Centralized constants management
- ✅ **Logging**: Structured logging with timestamps

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Set up git hooks
```bash
npm run prepare
```

### 3. Environment variables
Create a `.env` file:
```env
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASS=your_database_password
DB_HOST=localhost
DB_DIALECT=postgres
PORT=3000
```

### 4. Run the app
```bash
npm start
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start the server |
| `npm run lint` | Run ESLint checks |
| `npm run lint:fix` | Auto-fix lint issues |
| `npm run format` | Format code with Prettier |
| `npm run check-format` | Check if code is formatted |
| `npm run pre-commit` | Run custom pre-commit checks |

## Code Quality Rules

This project enforces strict coding standards:

### Naming Conventions
- **Files**: snake_case (e.g., `company_controller.js`)
- **Variables**: camelCase (e.g., `userName`)
- **Constants**: camelCase (e.g., `apiConstants`)
- **Classes**: camelCase (e.g., `companyService`)

### Pre-commit Checks
- ✅ No TODO/FIXME comments
- ✅ No console.log statements (use logger)
- ✅ Proper file naming
- ✅ No hardcoded strings in API files
- ✅ Architecture compliance

## Commit Messages

This repo uses [Conventional Commits](https://www.conventionalcommits.org/).

### Format

<type>(<scope>): <description>


### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Test changes
- `chore`: Maintenance tasks

### Examples
```bash
feat(auth): add user authentication endpoints
fix(users): resolve user creation validation bug
docs(readme): update installation instructions
refactor(api): move hardcoded strings to constants
```

## API Endpoints

- `POST /api/companies` - Create company
- `GET /api/companies` - Get all companies
- `GET /api/companies/:id` - Get company by ID
- `PUT /api/companies/:id` - Update company
- `DELETE /api/companies/:id` - Delete company

Similar endpoints for `/api/stores` and `/api/users`.

## Development

### Adding new features
1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes following the coding standards
3. Run checks: `npm run lint && npm run pre-commit`
4. Commit with conventional commit message
5. Push and create pull request

### Code quality checks run automatically on:
- Every commit (pre-commit hook)
- Every commit message (commit-msg hook)

## License

ISC
