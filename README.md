# CRM MVP - Unified Lead Management System

A complete CRM system with webhook integration for capturing leads from multiple sources (telephone and WhatsApp), with filtering, contact management, and export capabilities.

## 🚀 Quick Start

See [Quick Start Guide](./docs/QUICKSTART.md) for 5-minute setup.

## 📚 Documentation

- [Complete Setup Guide](./docs/README.md) - Detailed installation and configuration
- [Quick Start](./docs/QUICKSTART.md) - Get up and running in 5 minutes

## ✨ Features

### MVP Scope
- ✅ JWT Authentication (3 user roles)
- ✅ Webhook API with API key authentication
- ✅ Contact Management (view, edit, search)
- ✅ Advanced Filtering (source, date, call outcome, agent)
- ✅ Pagination (25 contacts per page)
- ✅ Full Touchpoint History
- ✅ CSV Export (email addresses)
- ✅ Auto-merge duplicate contacts
- ✅ PostgreSQL database
- ✅ React frontend with TailwindCSS

### Integrations
- **Yaxxa** (Voice/Telephone)
- **WotNot** (WhatsApp)

### Future Enhancements (Not in MVP)
- Email integration (Microsoft 365)
- Website forms
- Booking system integration
- Loyalty system
- Marketing automation
- POS integration

## 🛠 Technology Stack

- **Frontend**: React 18, Vite, TailwindCSS, Heroicons
- **Backend**: Node.js, Express, Sequelize ORM
- **Database**: PostgreSQL
- **Authentication**: JWT

## 📦 Project Structure

```
crm-mvp/
├── backend/          # Node.js/Express API
├── frontend/         # React application
└── docs/            # Documentation
```

## 🔧 Prerequisites

- Node.js v16+
- PostgreSQL v12+
- npm or yarn

## 📖 Installation

### 1. Database Setup
```bash
psql -U postgres
CREATE DATABASE crm_db;
\q
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run seed
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Access Application
Open http://localhost:3000

**Login Credentials:**
- Admin: admin@crm.com / admin123
- Manager: manager@crm.com / manager123
- Operator: operator@crm.com / operator123

## 🔌 Webhook Integration

### Endpoint
```
POST http://your-server:5000/api/webhook
```

### Headers
```
X-API-Key: {your_api_key}
Content-Type: application/json
```

### Request Body
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "mobile": "0821234567",
  "call_outcome": "answered",
  "agent": "Agent Smith"
}
```

**Note**: At least `email` OR `mobile` is required.

### API Keys
- Yaxxa (voice): `yaxxa-secure-api-key-123`
- WotNot (whatsapp): `wotnot-secure-api-key-456`

(Change these in production!)

## 📊 Mock Data

The seed script creates:
- 3 test users (admin, manager, operator)
- 50 mock contacts
- Various sources (voice, whatsapp)
- Multiple touchpoints per contact
- Realistic date ranges (last 90 days)

## 🧪 Testing

### Test Webhook (Voice)
```bash
curl -X POST http://localhost:5000/api/webhook \
  -H "Content-Type: application/json" \
  -H "X-API-Key: yaxxa-secure-api-key-123" \
  -d '{"name":"Test User","email":"test@example.com","mobile":"0821234567","call_outcome":"answered","agent":"Agent Smith"}'
```

### Test Webhook (WhatsApp)
```bash
curl -X POST http://localhost:5000/api/webhook \
  -H "Content-Type: application/json" \
  -H "X-API-Key: wotnot-secure-api-key-456" \
  -d '{"name":"WhatsApp User","mobile":"0829876543","whatsapp_message":"Interested"}'
```

## 🔐 Security

- JWT-based authentication
- API key authentication for webhooks
- Bcrypt password hashing
- Environment variable configuration
- CORS protection
- Helmet security headers

## 📝 License

Proprietary - All rights reserved

## 🤝 Support

For issues or questions:
1. Check documentation in `/docs/`
2. Review backend logs
3. Check browser console for frontend errors

## 🎯 Roadmap

Phase 1 (MVP): ✅ Complete
- Basic CRM with webhooks
- Contact management
- Filtering and export

Phase 2 (Future):
- Email integration
- Website forms
- Booking system integration

Phase 3 (Future):
- Loyalty system
- Marketing automation
- Advanced analytics

---

Built with ❤️ for efficient lead management
