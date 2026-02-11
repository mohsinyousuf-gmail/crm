# Quick Start Guide - CRM MVP

## 5-Minute Setup

### 1. Create Database (1 minute)
```bash
psql -U postgres
CREATE DATABASE crm_db;
\q
```

### 2. Setup Backend (2 minutes)
```bash
cd backend
npm install
cp .env.example .env
# Edit .env: Set DB_USER and DB_PASSWORD
npm run seed
npm run dev
```

Backend running on: http://localhost:5000

### 3. Setup Frontend (2 minutes)
```bash
# New terminal
cd frontend
npm install
npm run dev
```

Frontend running on: http://localhost:3000

### 4. Login
Navigate to: http://localhost:3000

**Credentials:**
- Email: `admin@crm.com`
- Password: `admin123`

---

## Testing Webhook

### Test Voice Call (Yaxxa)
```bash
curl -X POST http://localhost:5000/api/webhook \
  -H "Content-Type: application/json" \
  -H "X-API-Key: yaxxa-secure-api-key-123" \
  -d '{
    "name": "John Doe",
    "email": "john@test.com",
    "mobile": "0821234567",
    "call_outcome": "answered",
    "agent": "Agent Smith"
  }'
```

### Test WhatsApp (WotNot)
```bash
curl -X POST http://localhost:5000/api/webhook \
  -H "Content-Type: application/json" \
  -H "X-API-Key: wotnot-secure-api-key-456" \
  -d '{
    "name": "Jane Smith",
    "mobile": "0829876543",
    "whatsapp_message": "Interested in spa treatment"
  }'
```

---

## Key Features

### Filters Available
- **Search**: Name, email, or mobile
- **Source**: voice, whatsapp
- **Date Range**: From/To dates
- **Call Outcome**: answered, no_answer, busy, voicemail, callback_requested
- **Agent**: Agent Smith, Agent Johnson, Agent Williams, Agent Brown, Agent Davis

### Export
- Click "Export" button to download CSV
- Contains only email addresses
- Respects active filters

### Contact Details
- Click "View" on any contact
- See full touchpoint history
- Edit name, email, or mobile
- Timeline shows all interactions

---

## Default Data

The seed script creates:
- **3 Users**: admin, manager, operator
- **50 Contacts**: Mix of voice and whatsapp sources
- **Multiple Touchpoints**: Some contacts have 2-4 interactions

---

## Common Commands

### Restart Backend
```bash
cd backend
npm run dev
```

### Restart Frontend
```bash
cd frontend
npm run dev
```

### Re-seed Database
```bash
cd backend
npm run seed
```
**Warning**: This deletes all existing data!

---

## Troubleshooting

### Can't connect to database?
Check PostgreSQL is running:
```bash
pg_isready
```

### Port 5000 in use?
Change `PORT=5001` in backend `.env`

### Forgot login credentials?
- Admin: admin@crm.com / admin123
- Manager: manager@crm.com / manager123  
- Operator: operator@crm.com / operator123

---

## API Keys

When configuring Yaxxa or WotNot:

**Webhook URL**: `http://your-server:5000/api/webhook`

**API Keys** (from `.env`):
- Yaxxa: `yaxxa-secure-api-key-123`
- WotNot: `wotnot-secure-api-key-456`

**Header**: `X-API-Key: {api_key}`

**Required Fields**: At least `email` OR `mobile`

---

## Next Steps

1. ✅ Test login with all 3 users
2. ✅ Test filtering and search
3. ✅ Test webhook integration
4. ✅ Test contact editing
5. ✅ Test CSV export
6. ✅ Review contact detail page
7. ✅ Check touchpoint history

---

For detailed documentation, see `/docs/README.md`
