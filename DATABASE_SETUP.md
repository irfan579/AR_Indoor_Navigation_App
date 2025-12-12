# 🗄️ Database Setup Guide - RVITM Navigation System

## 📋 Overview
This guide explains how to set up and connect the database for the RVITM Indoor Navigation System.

## 🚀 Quick Start

### 1. Backend Setup
The backend is already configured to connect to Supabase PostgreSQL or use local data.

#### Option A: Supabase (Recommended)
1. Create a Supabase account at [supabase.com](https://supabase.com)
2. Create a new project
3. Get your database connection string
4. Set environment variable in backend:
   ```bash
   DATABASE_URL=postgresql://username:password@host:port/database
   ```

#### Option B: Local PostgreSQL
1. Install PostgreSQL locally
2. Create a database named `rvitm_navigation`
3. Set environment variable in backend:
   ```bash
   DATABASE_URL=postgresql://localhost:5432/rvitm_navigation
   ```

### 2. Frontend Configuration
The frontend automatically connects to the backend at `http://localhost:4006`.

To change the backend URL, create a `.env` file in the frontend directory:
```bash
REACT_APP_API_URL=http://your-backend-url:port
```

## 🗺️ Database Schema

### Waypoints Table
```sql
CREATE TABLE waypoints (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  x DECIMAL(10,2) NOT NULL,
  y DECIMAL(10,2) NOT NULL,
  category VARCHAR(100),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Edges Table
```sql
CREATE TABLE edges (
  id SERIAL PRIMARY KEY,
  from_id INTEGER REFERENCES waypoints(id),
  to_id INTEGER REFERENCES waypoints(id),
  distance DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 📊 Sample Data

### Insert RVITM Waypoints
```sql
INSERT INTO waypoints (name, x, y, category, description) VALUES
('Main Entrance', 0, 0, 'entrance', 'Main entrance of RVITM'),
('Student Interaction Area', -50, -30, 'student', 'Area for student interactions'),
('Admission Room', -50, -20, 'admin', 'Student admission office'),
('Principal Room', -50, -10, 'admin', 'Principal office'),
('Fees Room', -50, 0, 'admin', 'Fee collection office'),
('Lift & Stairs', 0, -15, 'facility', 'Elevator and staircase'),
('Washroom', -60, -25, 'facility', 'Public restroom'),
('Library', 50, -30, 'academic', 'Main library'),
('Computer Lab', 50, -20, 'academic', 'Computer laboratory'),
('Science Room', 50, -10, 'academic', 'Science laboratory'),
('Exit', 0, 30, 'exit', 'Main exit');
```

### Insert Edges (Connections)
```sql
INSERT INTO edges (from_id, to_id, distance) VALUES
(1, 2, 58.31),  -- Entrance to Student Interaction
(1, 3, 53.85),  -- Entrance to Admission
(1, 4, 50.99),  -- Entrance to Principal
(1, 5, 50.00),  -- Entrance to Fees
(1, 6, 15.00),  -- Entrance to Lift
(1, 7, 78.10),  -- Entrance to Washroom
(1, 8, 58.31),  -- Entrance to Library
(1, 9, 53.85),  -- Entrance to Computer Lab
(1, 10, 50.99), -- Entrance to Science Room
(1, 11, 30.00); -- Entrance to Exit
```

## 🔧 Backend Configuration

### Environment Variables
```bash
# Required
DATABASE_URL=your_database_connection_string

# Optional
PORT=4006
NODE_ENV=development
```

### Start Backend
```bash
cd indoor-nav-backend
npm install
npm start
```

## 📱 Frontend Configuration

### Environment Variables
```bash
# Backend API URL
REACT_APP_API_URL=http://localhost:4006
```

### Start Frontend
```bash
cd indoor-nav-frontend
npm install
npm start
```

## 🔍 Testing Database Connection

### 1. Check Backend Status
Visit `http://localhost:4006` - should show backend status information

### 2. Test API Endpoints
- `GET /waypoints` - List all waypoints
- `GET /edges` - List all edges
- `GET /graph` - Get combined data
- `GET /path?from=1&to=5` - Find path between waypoints

### 3. Check Frontend Status
The navigation page shows database connection status:
- ✅ Connected to database
- 🔄 Connecting to database...
- ❌ Database error: [error message]

## 🛠️ Troubleshooting

### Common Issues

#### 1. Backend Connection Failed
- Check if backend is running
- Verify DATABASE_URL is correct
- Check database server status

#### 2. Frontend Can't Connect
- Verify REACT_APP_API_URL is correct
- Check if backend is accessible
- Check CORS configuration

#### 3. Database Schema Issues
- Run the schema creation SQL
- Verify table structure matches expected format
- Check for missing columns

### Debug Commands
```bash
# Check backend logs
cd indoor-nav-backend && npm start

# Check frontend logs
cd indoor-nav-frontend && npm start

# Test database connection
psql $DATABASE_URL -c "SELECT * FROM waypoints LIMIT 5;"
```

## 📈 Performance Tips

1. **Indexes**: Add indexes on frequently queried columns
2. **Connection Pooling**: Backend uses connection pooling for efficiency
3. **Caching**: Frontend caches waypoint and edge data
4. **Lazy Loading**: Data is loaded only when needed

## 🔐 Security Notes

1. **Environment Variables**: Never commit .env files to version control
2. **Database Access**: Use read-only database user for production
3. **API Rate Limiting**: Consider implementing rate limiting for production
4. **HTTPS**: Use HTTPS in production for secure communication

## 📞 Support

If you encounter issues:
1. Check the console logs in browser and terminal
2. Verify all environment variables are set correctly
3. Ensure database server is running and accessible
4. Check network connectivity between frontend and backend

---

**Happy Navigating! 🗺️✨**
