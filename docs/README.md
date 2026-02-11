# CRM MVP - Setup and Installation Guide

## Overview

This is a Unified CRM system with webhook integration for capturing leads from multiple sources (Yaxxa voice calls and WotNot WhatsApp). The system includes filtering, pagination, contact management, and CSV export functionality.

## Technology Stack

- **Frontend**: React 18 + Vite + TailwindCSS
- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **Authentication**: JWT

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Project Structure

```
crm-mvp/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── contactController.js
│   │   └── webhookController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── webhook.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Contact.js
│   │   ├── ContactHistory.js
│   │   └── index.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── contacts.js
│   │   └── webhook.js
│   ├── scripts/
│   │   └── seed.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Contacts.jsx
│   │   │   └── ContactDetail.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── docs/
    └── README.md (this file)
```

## Installation Steps

### 1. Database Setup

First, create a PostgreSQL database:

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE crm_db;

# Exit psql
\q
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env file with your database credentials
# Update DB_USER, DB_PASSWORD, and other settings as needed
nano .env
```

**Important**: Update the following in `.env`:
- `DB_USER` - Your PostgreSQL username
- `DB_PASSWORD` - Your PostgreSQL password
- `JWT_SECRET` - Change to a secure random string
- `API_KEY_YAXXA` - API key for Yaxxa webhook authentication
- `API_KEY_WOTNOT` - API key for WotNot webhook authentication

### 3. Seed Database with Mock Data

```bash
# Still in backend directory
npm run seed
```

This will:
- Create all database tables
- Create 3 test users (admin, manager, operator)
- Create 50 mock contacts with various sources and touchpoint history

**Test User Credentials:**
- Admin: `admin@crm.com` / `admin123`
- Manager: `manager@crm.com` / `manager123`
- Operator: `operator@crm.com` / `operator123`

### 4. Start Backend Server

```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

The backend server will run on `http://localhost:5000`

### 5. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will run on `http://localhost:3000`

### 6. Access the Application

Open your browser and navigate to: `http://localhost:3000`

Login with any of the test credentials above.

## Features

### 1. Authentication
- JWT-based authentication
- 3 user roles: System Admin, Manager, Operator
- All roles have full access in MVP

### 2. Contact Management
- View all contacts with pagination (25 per page)
- Search by name, email, or mobile
- Filter by source, date range, call outcome, and agent
- View individual contact details with full touchpoint history
- Edit contact information (name, email, mobile)

### 3. Webhook Integration
- Single webhook endpoint: `POST /api/webhook`
- Accepts JSON data from third-party sources
- API key authentication (unique key per source)
- Automatic contact merging based on email or mobile
- Stores full touchpoint history

### 4. Export Functionality
- Export filtered contacts to CSV
- Only exports email addresses
- No limit on export size

## API Documentation

### Authentication Endpoints

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@crm.com",
  "password": "admin123"
}

Response:
{
  "token": "jwt_token_here",
  "user": {
    "id": "uuid",
    "name": "System Admin",
    "email": "admin@crm.com",
    "role": "system_admin"
  }
}
```

### Contact Endpoints

All contact endpoints require Bearer token authentication:
```
Authorization: Bearer {your_jwt_token}
```

#### Get Contacts (with filtering and pagination)
```
GET /api/contacts?page=1&limit=25&search=john&source=voice&dateFrom=2024-01-01&dateTo=2024-12-31&callOutcome=answered&agent=Agent%20Smith

Response:
{
  "contacts": [...],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 25,
    "totalPages": 4
  }
}
```

#### Get Single Contact
```
GET /api/contacts/{id}

Response:
{
  "contact": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "mobile": "0821234567",
    "source": "voice",
    "dynamicFields": {...},
    "createdAt": "2024-01-01T00:00:00Z",
    "history": [...]
  }
}
```

#### Update Contact
```
PUT /api/contacts/{id}
Content-Type: application/json

{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "mobile": "0829999999"
}
```

#### Export Contacts
```
GET /api/contacts/export?source=voice&dateFrom=2024-01-01

Response: CSV file download
```

### Webhook Endpoint

#### Receive Webhook Data
```
POST /api/webhook
X-API-Key: {your_api_key}
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "mobile": "0821111111",
  "call_outcome": "answered",
  "agent": "Agent Johnson",
  "any_other_field": "value"
}

Response:
{
  "success": true,
  "message": "Webhook data received successfully",
  "contactId": "uuid"
}
```

**Required Headers:**
- `X-API-Key`: Must match either `API_KEY_YAXXA` or `API_KEY_WOTNOT` from .env

**Required Fields (at least one):**
- `email` OR `mobile` (at least one must be present)

**Fixed Fields:**
- `name` (optional)
- `email` (optional, but required if mobile is missing)
- `mobile` (optional, but required if email is missing)

**Dynamic Fields:**
- Any other fields in the JSON payload will be stored in `dynamicFields`

## Testing the Webhook

You can test the webhook using curl or Postman:

```bash
# Test with Yaxxa API key (voice source)
curl -X POST http://localhost:5000/api/webhook \
  -H "Content-Type: application/json" \
  -H "X-API-Key: yaxxa-secure-api-key-123" \
  -d '{
    "name": "Test Contact",
    "email": "test@example.com",
    "mobile": "0821234567",
    "call_outcome": "answered",
    "agent": "Agent Smith",
    "call_duration": 300,
    "caller_number": "0821234567"
  }'

# Test with WotNot API key (whatsapp source)
curl -X POST http://localhost:5000/api/webhook \
  -H "Content-Type: application/json" \
  -H "X-API-Key: wotnot-secure-api-key-456" \
  -d '{
    "name": "WhatsApp User",
    "mobile": "0829876543",
    "whatsapp_message": "Interested in booking",
    "chat_initiated": true
  }'
```

## Database Schema

### Users Table
- `id` (UUID, Primary Key)
- `name` (String)
- `email` (String, Unique)
- `password` (String, Hashed)
- `role` (Enum: system_admin, manager, operator)
- `isActive` (Boolean)
- `createdAt` (Timestamp)
- `updatedAt` (Timestamp)

### Contacts Table
- `id` (UUID, Primary Key)
- `name` (String, Nullable)
- `email` (String, Nullable, Indexed)
- `mobile` (String, Nullable, Indexed)
- `source` (String, Indexed) - Latest source
- `dynamicFields` (JSONB) - Stores dynamic webhook data
- `createdAt` (Timestamp, Indexed)
- `updatedAt` (Timestamp)

**Constraint**: Either email OR mobile must be present

### Contact History Table
- `id` (UUID, Primary Key)
- `contactId` (UUID, Foreign Key → Contacts)
- `source` (String, Indexed)
- `data` (JSONB) - Full webhook payload for this touchpoint
- `touchpointDate` (Timestamp, Indexed)
- `createdAt` (Timestamp)
- `updatedAt` (Timestamp)

## Business Logic

### Contact Merging
When a webhook receives data:
1. Check if a contact exists with matching email OR mobile
2. If found: Update existing contact with latest data and add to history
3. If not found: Create new contact and add initial history entry

The latest data always overwrites previous data for the contact record itself, but all historical touchpoints are preserved in the ContactHistory table.

### Source Tracking
- Each contact has a `source` field showing the most recent source
- Full source history is maintained in ContactHistory
- Sources: `voice` (Yaxxa), `whatsapp` (WotNot)

## Troubleshooting

### Database Connection Issues
```
Error: Unable to connect to database
```
- Verify PostgreSQL is running: `pg_isready`
- Check database credentials in `.env`
- Ensure database `crm_db` exists

### Port Already in Use
```
Error: Port 5000 is already in use
```
- Change `PORT` in backend `.env` file
- Update proxy in frontend `vite.config.js` to match

### API Errors
```
401 Unauthorized
```
- Check if token is included in request headers
- Token may have expired - log in again

### Webhook Not Working
```
401 Invalid API key
```
- Verify `X-API-Key` header matches keys in backend `.env`
- Check that keys match: `API_KEY_YAXXA` or `API_KEY_WOTNOT`

## Development

### Backend Development
```bash
cd backend
npm run dev  # Auto-reloads on file changes
```

### Frontend Development
```bash
cd frontend
npm run dev  # Hot reload enabled
```

### Database Reset (Re-seed)
```bash
cd backend
npm run seed  # This will drop all tables and re-create with fresh data
```

## Production Deployment

### Backend
1. Set `NODE_ENV=production` in `.env`
2. Use a secure `JWT_SECRET`
3. Configure proper PostgreSQL credentials
4. Use a process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start server.js --name crm-backend
   ```

### Frontend
1. Build production bundle:
   ```bash
   cd frontend
   npm run build
   ```
2. Serve the `dist` folder with nginx or similar

### Security Recommendations
- Use HTTPS in production
- Change all default API keys
- Use strong passwords for database
- Implement rate limiting on webhook endpoint
- Set up proper CORS policies
- Use environment-specific `.env` files

## API Keys for Integration

When integrating with Yaxxa and WotNot:

1. Share the webhook URL: `https://your-domain.com/api/webhook`
2. Provide their respective API keys:
   - Yaxxa: Value of `API_KEY_YAXXA` from `.env`
   - WotNot: Value of `API_KEY_WOTNOT` from `.env`
3. They must include the API key in header: `X-API-Key: {their_api_key}`
4. They must send JSON data with at least `email` OR `mobile`

## Support

For issues or questions, refer to:
- Backend logs in terminal running `npm run dev`
- Frontend console in browser developer tools
- Database logs: Check PostgreSQL logs

## Next Steps (Future Enhancements)

This MVP excludes the following (to be implemented later):
- Email integration (Microsoft 365)
- Website forms integration
- Booking system integration
- Loyalty system
- Marketing automation
- POS integration
- Historical data migration

## License

Proprietary - All rights reserved
