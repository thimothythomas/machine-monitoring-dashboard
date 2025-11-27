# 🏭 Machine Monitoring Dashboard

A comprehensive real-time industrial machine monitoring system built with modern web technologies. This dashboard provides administrators with real-time insights into machine performance, temperature monitoring, and operational status tracking.

## 🌟 Features

### 🔐 Authentication & Security
- **JWT-based Authentication** with secure token management
- **Protected Routes** ensuring authorized access only
- **Admin Login System** with predefined credentials

### 📊 Real-time Monitoring
- **Live Dashboard** with auto-refresh every 10 seconds
- **Machine Status Tracking** (Running, Stopped, Maintenance, Idle)
- **Temperature Monitoring** with visual indicators
- **Energy Consumption Tracking**
- **WebSocket Integration** for real-time updates

### 🎨 Modern UI/UX
- **Minimal Design** with clean gray-scale color scheme
- **Responsive Layout** optimized for all devices
- **Interactive Charts** showing temperature trends
- **Status Indicators** with color-coded visual cues
- **Smooth Animations** and transitions

### 🛠️ Technical Excellence
- **TypeScript** with full type safety
- **ESLint** compliance with zero errors/warnings
- **Clean Architecture** with separation of concerns
- **RESTful API** design with proper HTTP methods
- **Real-time WebSocket** communication

## 🚀 Technology Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Composable charting library
- **FontAwesome** - Icon library
- **Axios** - HTTP client for API communication
- **js-cookie** - Cookie management

### Backend
- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe server-side development
- **JWT** - JSON Web Token authentication
- **bcrypt** - Password hashing
- **WebSocket** - Real-time communication
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v8 or higher)
- **Git** for version control

## 🛠️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/machine-monitoring-dashboard.git
cd machine-monitoring-dashboard
```

### 2️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the development server
npm run start:dev
```

The backend API will be available at: `http://localhost:3001/api`

### 3️⃣ Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend/machine-monitoring-frontend

# Install dependencies
npm install

# Start the development server
PORT=3002 npm run dev
```

The frontend application will be available at: `http://localhost:3002`

## 🌐 Access the Application

1. **Open your browser** and navigate to `http://localhost:3002`
2. **Login** with the following credentials:
   - **Email**: `admin@example.com`
   - **Password**: `password123`
3. **Explore** the dashboard and machine details!

## 📖 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| `POST` | `/api/auth/login` | User login | `{"email": "admin@example.com", "password": "password123"}` |
| `GET` | `/api/auth/profile` | Get user profile | N/A (Requires Bearer Token) |

### Machine Endpoints

| Method | Endpoint | Description | Authorization |
|--------|----------|-------------|---------------|
| `GET` | `/api/machines` | Get all machines | Bearer Token Required |
| `GET` | `/api/machines/:id` | Get specific machine | Bearer Token Required |
| `POST` | `/api/machines/:id/update` | Update machine readings | Bearer Token Required |

### Example API Requests

#### Login Request
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@example.com", "password": "password123"}'
```

#### Get All Machines
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  http://localhost:3001/api/machines
```

## 🏗️ Project Structure

```
machine-monitoring-dashboard/
├── backend/                          # NestJS Backend Application
│   ├── src/
│   │   ├── auth/                     # Authentication module
│   │   │   ├── dto/                  # Data Transfer Objects
│   │   │   ├── guards/               # Auth guards
│   │   │   └── strategies/           # JWT strategy
│   │   ├── machines/                 # Machines module
│   │   │   └── dto/                  # Machine DTOs
│   │   ├── websockets/               # WebSocket gateway
│   │   └── common/                   # Shared interfaces
│   ├── package.json
│   └── tsconfig.json
├── frontend/machine-monitoring-frontend/  # Next.js Frontend Application
│   ├── src/
│   │   ├── app/                      # App Router pages
│   │   │   ├── dashboard/            # Dashboard page
│   │   │   ├── login/                # Login page
│   │   │   └── machines/             # Machine details pages
│   │   ├── components/               # Reusable components
│   │   ├── context/                  # React contexts
│   │   ├── hooks/                    # Custom hooks
│   │   ├── services/                 # API services
│   │   └── types/                    # TypeScript types
│   ├── package.json
│   └── next.config.ts
└── README.md                         # Project documentation
```

## 🔧 Development Commands

### Backend Commands
```bash
cd backend

# Development mode with hot reload
npm run start:dev

# Build for production
npm run build

# Run production build
npm run start:prod

# Run tests
npm run test

# Lint code
npm run lint
```

### Frontend Commands
```bash
cd frontend/machine-monitoring-frontend

# Development mode
PORT=3002 npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests (if configured)
npm test

# Lint code
npm run lint
```

## 🌟 Key Features Demonstration

### Dashboard Overview
- **Statistics Cards**: Total machines, running count, maintenance count, stopped count
- **Real-time Table**: Machine ID, name, status, temperature, last updated timestamp
- **Auto-refresh**: Data updates every 10 seconds automatically
- **Manual Refresh**: Button to refresh data on demand

### Machine Details
- **Individual Machine View**: Comprehensive machine information
- **Temperature Charts**: Historical temperature data visualization
- **Status Monitoring**: Current operational status
- **Real-time Updates**: Live data streaming

### Authentication Flow
- **Secure Login**: JWT token-based authentication
- **Session Management**: Automatic token refresh and logout
- **Route Protection**: Unauthorized access prevention

## 🎯 System Requirements

### Minimum Requirements
- **RAM**: 4GB
- **Storage**: 1GB free space
- **Network**: Internet connection for dependencies

### Recommended Requirements
- **RAM**: 8GB or higher
- **Storage**: 2GB free space
- **Network**: Stable internet connection

## 🔍 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Kill processes on ports 3001 and 3002
lsof -ti:3001,3002 | xargs kill -9
```

#### CORS Issues
- Ensure backend CORS configuration includes `http://localhost:3002`
- Check that both servers are running on correct ports

#### Authentication Problems
- Verify login credentials: `admin@example.com` / `password123`
- Check browser console for detailed error messages
- Ensure backend is running and accessible

## 📱 Browser Compatibility

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- **NestJS Team** for the excellent backend framework
- **Next.js Team** for the amazing React framework
- **Tailwind CSS** for the utility-first CSS framework
- **FontAwesome** for the beautiful icons
- **Recharts** for the charting library

## 📊 System Architecture

```
┌─────────────────┐    HTTP/WebSocket    ┌──────────────────┐
│   Next.js       │ ←─────────────────→  │   NestJS         │
│   Frontend      │    (Port 3002)       │   Backend        │
│                 │                      │   (Port 3001)    │
├─────────────────┤                      ├──────────────────┤
│ • Dashboard     │                      │ • Authentication │
│ • Login         │                      │ • Machine API    │
│ • Machine Views │                      │ • WebSocket      │
│ • Auth Context  │                      │ • Data Simulation│
└─────────────────┘                      └──────────────────┘
```

---

## 🚀 Quick Start Summary

1. **Clone** the repository
2. **Install** backend dependencies and start server (`npm install && npm run start:dev`)
3. **Install** frontend dependencies and start server (`npm install && PORT=3002 npm run dev`)
4. **Access** application at `http://localhost:3002`
5. **Login** with `admin@example.com` / `password123`
6. **Enjoy** monitoring your machines! 🎉