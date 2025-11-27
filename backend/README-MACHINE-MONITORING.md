# Machine Monitoring Dashboard - Backend

A professional NestJS backend API for monitoring industrial machines with JWT authentication, real-time WebSocket updates, and comprehensive validation.

## Features

- **JWT Authentication**: Secure login system with token-based authentication
- **Machine Monitoring API**: Complete CRUD operations for machine data
- **Real-time Updates**: WebSocket support for live temperature monitoring
- **Data Validation**: Comprehensive input validation with class-validator
- **Security**: Protected routes with Passport JWT guards
- **Professional Structure**: Modular architecture following NestJS best practices

## Project Structure

```
src/
├── auth/                   # Authentication module
│   ├── dto/               # Data Transfer Objects
│   ├── guards/            # JWT Guards
│   ├── strategies/        # Passport strategies
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── machines/              # Machine monitoring module
│   ├── dto/               # Machine DTOs
│   ├── machines.controller.ts
│   ├── machines.service.ts
│   └── machines.module.ts
├── websockets/            # Real-time communication
│   ├── machine-monitoring.gateway.ts
│   └── websockets.module.ts
├── common/               # Shared interfaces and utilities
│   └── interfaces/
└── main.ts               # Application bootstrap
```

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Development Mode**
   ```bash
   npm run start:dev
   ```

4. **Production Build**
   ```bash
   npm run build
   npm run start:prod
   ```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (Protected)

### Machine Monitoring
- `GET /api/machines` - Get all machines (Protected)
- `GET /api/machines/:id` - Get specific machine (Protected)
- `POST /api/machines/:id/update` - Update machine readings (Protected)

## Authentication

### Login Credentials
```json
{
  "email": "admin@company.com",
  "password": "password123"
}
```
OR
```json
{
  "email": "operator@company.com", 
  "password": "password123"
}
```

### Using Protected Routes
Include the JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## API Usage Examples

### 1. Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@company.com","password":"password123"}'
```

### 2. Get All Machines
```bash
curl -X GET http://localhost:3001/api/machines \
  -H "Authorization: Bearer <your-jwt-token>"
```

### 3. Update Machine
```bash
curl -X POST http://localhost:3001/api/machines/1/update \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-jwt-token>" \
  -d '{"temperature":80,"status":"Running"}'
```

## WebSocket Events

Connect to WebSocket server at `ws://localhost:3001`

### Client Events
- `subscribe-machine` - Subscribe to specific machine updates
- `unsubscribe-machine` - Unsubscribe from machine updates

### Server Events
- `machines-data` - All machines data (emitted every 5 seconds)
- `temperature-update` - Real-time temperature changes
- `machine-updated` - Manual machine updates

### Example WebSocket Usage (JavaScript)
```javascript
const socket = io('http://localhost:3001');

// Listen for all machines data
socket.on('machines-data', (machines) => {
  console.log('Updated machines:', machines);
});

// Subscribe to specific machine
socket.emit('subscribe-machine', { machineId: 1 });

// Listen for temperature updates
socket.on('temperature-update', (data) => {
  console.log('Temperature update:', data);
});
```

## Data Models

### Machine Object
```typescript
{
  id: number;
  name: string;
  status: 'Running' | 'Idle' | 'Stopped' | 'Maintenance';
  temperature: number;
  energyConsumption: number;
  lastUpdated: Date;
}
```

### Update Machine DTO
```typescript
{
  name?: string;
  status?: 'Running' | 'Idle' | 'Stopped' | 'Maintenance';
  temperature?: number; // -50 to 200
  energyConsumption?: number; // 0 to 10000
}
```

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Deployment

### Environment Variables for Production
```env
NODE_ENV=production
PORT=3001
JWT_SECRET=<strong-secret-key>
FRONTEND_URL=https://your-frontend-domain.com
```

## Development

### Available Scripts
- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with hot reload
- `npm run start:debug` - Start in debug mode
- `npm run build` - Build the application
- `npm run lint` - Lint the code
- `npm run format` - Format the code

## Security Features

- **JWT Token Authentication** with configurable expiration
- **Password Hashing** using bcrypt
- **Input Validation** with class-validator
- **CORS Configuration** for secure cross-origin requests
- **Route Guards** to protect sensitive endpoints



**Built with NestJS, JWT, WebSockets, and TypeScript**