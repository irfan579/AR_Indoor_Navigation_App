# 🏛️ RVITM Indoor Navigation System

A comprehensive indoor navigation system for RVITM (Raja Vithal Institute of Technology and Management) with advanced features including AR navigation, 3D floor plans, and real-time pathfinding.

## 🌟 Features

### 🔐 Authentication System
- **User Registration & Login**: Secure authentication with form validation
- **Multiple User Types**: Support for Students, Faculty, Staff, and Visitors
- **Session Management**: Persistent login sessions with localStorage

### 🗺️ Navigation Features
- **Indoor Pathfinding**: A* algorithm for optimal route calculation
- **Real-time Navigation**: Turn-by-turn directions with visual cues
- **Multi-floor Support**: Navigation across different building levels
- **Room Search**: Quick location finder for rooms and facilities

### 📱 Advanced Technologies
- **AR Navigation**: Augmented reality navigation with camera integration
- **3D Floor Plans**: Interactive 3D visualization of building layouts
- **Voice Guidance**: Audio navigation instructions
- **Mobile Responsive**: Optimized for all device sizes

### 🎨 Modern UI/UX
- **Clean Design**: Modern, intuitive interface with gradient backgrounds
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Accessibility**: WCAG compliant with proper focus management
- **Cross-browser Support**: Works on all modern browsers

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rvitm-indoor-navigation
   ```

2. **Install dependencies**
   ```bash
   # Install frontend dependencies
   cd indoor-nav-frontend
   npm install

   # Install backend dependencies
   cd ../indoor-nav-backend
   npm install
   ```

3. **Start the servers**
   ```bash
   # Start backend server (Terminal 1)
   cd indoor-nav-backend
   npm start

   # Start frontend server (Terminal 2)
   cd indoor-nav-frontend
   npm start
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4006

### Demo Credentials
- **Username**: `admin`
- **Password**: `admin123`

## 📁 Project Structure

```
rvitm-indoor-navigation/
├── indoor-nav-frontend/          # React frontend application
│   ├── src/
│   │   ├── components/           # React components
│   │   │   ├── LoginPage.js      # Authentication login
│   │   │   ├── RegisterPage.js   # User registration
│   │   │   ├── Dashboard.js      # Main dashboard
│   │   │   ├── NavigationMenu.js # Navigation menu
│   │   │   ├── FloorPlan3D.js    # 3D floor plan viewer
│   │   │   └── ARNavigation.js   # AR navigation component
│   │   ├── contexts/             # React contexts
│   │   │   └── DatabaseContext.js # Database state management
│   │   ├── services/             # API services
│   │   │   └── databaseService.js # Backend API integration
│   │   └── App.js                # Main application component
│   └── package.json
├── indoor-nav-backend/           # Express.js backend server
│   ├── index.js                  # Main server file
│   ├── map.json                  # Navigation data
│   └── package.json
└── README.md
```

## 🛠️ Technology Stack

### Frontend
- **React 18**: Modern React with hooks and functional components
- **React Router**: Client-side routing
- **Framer Motion**: Smooth animations and transitions
- **Axios**: HTTP client for API communication
- **CSS-in-JS**: Inline styles for component styling

### Backend
- **Express.js**: Node.js web framework
- **PostgreSQL**: Database (with fallback to JSON files)
- **CORS**: Cross-origin resource sharing
- **Body Parser**: Request body parsing

### Algorithms
- **A* Pathfinding**: Optimal route calculation
- **Graph Theory**: Navigation graph management
- **Spatial Indexing**: Efficient location queries

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/rvitm_nav

# Server Configuration
PORT=4006
NODE_ENV=development
```

### Database Setup

The application works with both PostgreSQL and JSON file storage:

1. **PostgreSQL Setup** (Recommended for production)
   - Install PostgreSQL
   - Create database: `rvitm_nav`
   - Set `DATABASE_URL` environment variable

2. **JSON File Storage** (Default for development)
   - Uses `map.json` file for navigation data
   - No additional setup required

## 📊 Navigation Data Structure

### Waypoints
```json
{
  "id": 1,
  "name": "Main Entrance",
  "x": 0,
  "y": 0,
  "category": "entrance"
}
```

### Edges (Connections)
```json
{
  "id": 1,
  "from_id": 1,
  "to_id": 2,
  "distance": 5
}
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Navigation
- `GET /waypoints` - Get all navigation points
- `GET /edges` - Get all connections
- `GET /path?from=1&to=5` - Find optimal path
- `GET /graph` - Get complete navigation graph

### Status
- `GET /status` - Server health check
- `GET /` - API information

## 🧪 Testing

### Manual Testing
1. **Login Flow**: Test user authentication
2. **Navigation**: Test pathfinding between different rooms
3. **AR Features**: Test camera integration (requires HTTPS)
4. **3D Visualization**: Test floor plan interactions

### Automated Testing
```bash
# Run frontend tests
cd indoor-nav-frontend
npm test

# Run backend tests
cd indoor-nav-backend
npm test
```

## 🚀 Deployment

### Frontend Deployment
```bash
cd indoor-nav-frontend
npm run build
# Deploy build/ folder to your hosting service
```

### Backend Deployment
```bash
cd indoor-nav-backend
npm start
# Use PM2 or similar for production process management
```

## 🔒 Security Features

- **Input Validation**: All user inputs are validated
- **SQL Injection Protection**: Parameterized queries
- **CORS Configuration**: Proper cross-origin settings
- **Error Handling**: Graceful error management
- **Session Security**: Secure session management

## 📱 Mobile Support

- **Responsive Design**: Works on all screen sizes
- **Touch Gestures**: Optimized for touch interactions
- **Progressive Web App**: Can be installed on mobile devices
- **Offline Support**: Basic functionality without internet

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is developed for RVITM (Raja Vithal Institute of Technology and Management) and is intended for educational and institutional use.

## 👥 Development Team

- **Frontend Development**: React.js, Modern UI/UX
- **Backend Development**: Node.js, Express.js
- **Navigation Algorithms**: A* Pathfinding, Graph Theory
- **AR Integration**: WebRTC, Camera APIs
- **3D Visualization**: Three.js, WebGL

## 📞 Support

For technical support or questions:
- **Email**: support@rvitm.edu
- **Documentation**: See `/docs` folder for detailed guides
- **Issues**: Use GitHub Issues for bug reports

## 🔄 Version History

- **v1.0.0**: Initial release with basic navigation
- **v1.1.0**: Added AR navigation features
- **v1.2.0**: Enhanced 3D floor plans
- **v1.3.0**: Improved authentication system
- **v2.0.0**: Complete UI/UX overhaul

---

**Built with ❤️ for RVITM Community**
