# Next.js + Java Spring Boot Registration App

A full-stack registration application with Next.js frontend and Java Spring Boot backend.

## Project Structure

```
nextjs-app/
├── src/                    # Next.js frontend
│   ├── app/
│   ├── components/
│   └── ...
├── backend/                # Java Spring Boot backend
│   ├── src/main/java/com/example/registration/
│   │   ├── controller/     # REST controllers
│   │   ├── service/        # Business logic
│   │   ├── repository/     # Data access layer
│   │   ├── entity/         # JPA entities
│   │   ├── dto/           # Data transfer objects
│   │   ├── config/        # Configuration classes
│   │   └── util/          # Utility classes
│   └── src/main/resources/
│       └── application.properties
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- Java 17 or higher
- Maven 3.6 or higher
- MongoDB 4.4 or higher

## Backend Setup (Java Spring Boot)

### 1. Database Setup

Start MongoDB service:

```bash
# Start MongoDB (Ubuntu/Debian)
sudo systemctl start mongod

# Or start MongoDB manually
mongod --dbpath /path/to/your/db
```

Create database and collections:

```bash
# Run the MongoDB setup script
mongosh < backend/mongodb-setup.js
```

Or manually in MongoDB shell:

```javascript
use registration_db;
db.createCollection("users");
db.users.createIndex({ "username": 1 }, { unique: true });
db.users.createIndex({ "email": 1 }, { unique: true });
```

### 2. Update Database Configuration

Edit `backend/src/main/resources/application.properties`:

```properties
spring.data.mongodb.host=localhost
spring.data.mongodb.port=27017
spring.data.mongodb.database=registration_db
```

### 3. Run the Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend will be available at `http://localhost:8080`

### 4. Test the Backend

```bash
# Health check
curl http://localhost:8080/api/auth/health

# Register a user
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

## Frontend Setup (Next.js)

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Frontend

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Backend Endpoints

- `POST /api/auth/register` - Register a new user
- `GET /api/auth/health` - Health check

### Request/Response Format

#### Register Request
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "firstName": "string",
  "lastName": "string"
}
```

#### Register Response
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2024-01-01T00:00:00",
    "token": "jwt_token_here"
  }
}
```

## Features

### Backend Features
- ✅ User registration with validation
- ✅ Password hashing with BCrypt
- ✅ JWT token generation
- ✅ MySQL database integration
- ✅ CORS configuration for frontend
- ✅ Input validation
- ✅ Error handling
- ✅ RESTful API design

### Frontend Features
- ✅ Modern React form with TypeScript
- ✅ Real-time validation
- ✅ Responsive design with Tailwind CSS
- ✅ Loading states
- ✅ Error handling
- ✅ Success feedback

## Development

### Running Both Services

1. Start the backend:
```bash
cd backend
mvn spring-boot:run
```

2. Start the frontend (in a new terminal):
```bash
npm run dev
```

### Database Schema

The application uses MongoDB with the following document structure:

```javascript
{
  "_id": ObjectId("..."),
  "username": "string",
  "email": "string", 
  "password": "string",
  "first_name": "string",
  "last_name": "string",
  "created_at": ISODate("..."),
  "updated_at": ISODate("...")
}
```

Indexes:
- `username` (unique)
- `email` (unique)
- Text search on `firstName`, `lastName`, `username`

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MongoDB is running (`sudo systemctl status mongod`)
   - Check MongoDB connection settings in `application.properties`
   - Verify database and collection exist

2. **CORS Error**
   - Ensure backend is running on port 8080
   - Check CORS configuration in `SecurityConfig.java`

3. **Port Already in Use**
   - Change port in `application.properties` (backend)
   - Change port in `package.json` scripts (frontend)

### Logs

- Backend logs: Check console output when running `mvn spring-boot:run`
- Frontend logs: Check browser console and terminal output

## Security Features

- Password hashing with BCrypt
- JWT token authentication
- Input validation and sanitization
- CORS protection
- SQL injection prevention (JPA)

## Next Steps

- Add login functionality
- Implement user authentication middleware
- Add password reset feature
- Implement user profile management
- Add email verification
- Add role-based access control