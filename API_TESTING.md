# 🧪 API Testing Guide - Mini CRM

This guide provides example API calls for testing all endpoints using tools like Postman, Insomnia, or curl.

---

## 🔧 Setup

### Base URL
```
http://localhost:5000/api
```

### Headers
All authenticated requests require:
```
x-auth-token: <your-jwt-token>
Content-Type: application/json
```

---

## 1️⃣ Authentication Endpoints

### Register New User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@minicrm.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "name": "Admin User",
    "email": "admin@minicrm.com",
    "role": "admin"
  }
}
```

---

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "admin@minicrm.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "name": "Admin User",
    "email": "admin@minicrm.com",
    "role": "admin"
  }
}
```

---

### Get Current User
```http
GET /auth/me
x-auth-token: <your-jwt-token>
```

**Response (200):**
```json
{
  "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
  "name": "Admin User",
  "email": "admin@minicrm.com",
  "role": "admin",
  "createdAt": "2026-02-02T10:00:00.000Z"
}
```

---

## 2️⃣ Lead Endpoints

### Get All Leads
```http
GET /leads
x-auth-token: <your-jwt-token>
```

**With Filters:**
```http
GET /leads?status=new&source=Website&search=john
x-auth-token: <your-jwt-token>
```

**Response (200):**
```json
[
  {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "company": "Tech Corp",
    "source": "Website",
    "status": "new",
    "priority": "high",
    "message": "Interested in your services",
    "estimatedValue": 5000,
    "notes": [],
    "createdAt": "2026-02-02T10:00:00.000Z",
    "updatedAt": "2026-02-02T10:00:00.000Z"
  }
]
```

---

### Get Lead Statistics
```http
GET /leads/stats
x-auth-token: <your-jwt-token>
```

**Response (200):**
```json
{
  "totalLeads": 25,
  "newLeads": 8,
  "contactedLeads": 10,
  "qualifiedLeads": 4,
  "convertedLeads": 2,
  "lostLeads": 1,
  "conversionRate": 8.00,
  "leadsBySource": [
    { "_id": "Website", "count": 15 },
    { "_id": "Referral", "count": 7 },
    { "_id": "Social Media", "count": 3 }
  ],
  "totalEstimatedValue": 125000
}
```

---

### Get Single Lead
```http
GET /leads/:id
x-auth-token: <your-jwt-token>
```

**Example:**
```http
GET /leads/65a1b2c3d4e5f6g7h8i9j0k2
x-auth-token: <your-jwt-token>
```

**Response (200):**
```json
{
  "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "company": "Tech Corp",
  "source": "Website",
  "status": "new",
  "priority": "high",
  "message": "Interested in your services",
  "estimatedValue": 5000,
  "notes": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k3",
      "content": "Called client, very interested",
      "createdBy": "admin@minicrm.com",
      "createdAt": "2026-02-02T11:00:00.000Z"
    }
  ],
  "createdAt": "2026-02-02T10:00:00.000Z",
  "updatedAt": "2026-02-02T11:00:00.000Z"
}
```

---

### Create New Lead
```http
POST /leads
x-auth-token: <your-jwt-token>
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1987654321",
  "company": "Startup Inc",
  "source": "Referral",
  "priority": "medium",
  "message": "Looking for CRM solution",
  "estimatedValue": 8000
}
```

**Response (201):**
```json
{
  "_id": "65a1b2c3d4e5f6g7h8i9j0k4",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1987654321",
  "company": "Startup Inc",
  "source": "Referral",
  "status": "new",
  "priority": "medium",
  "message": "Looking for CRM solution",
  "estimatedValue": 8000,
  "notes": [],
  "createdAt": "2026-02-02T12:00:00.000Z",
  "updatedAt": "2026-02-02T12:00:00.000Z"
}
```

---

### Update Lead
```http
PUT /leads/:id
x-auth-token: <your-jwt-token>
Content-Type: application/json

{
  "status": "contacted",
  "priority": "high"
}
```

**Example:**
```http
PUT /leads/65a1b2c3d4e5f6g7h8i9j0k2
x-auth-token: <your-jwt-token>
Content-Type: application/json

{
  "status": "contacted",
  "priority": "high",
  "estimatedValue": 10000
}
```

**Response (200):**
```json
{
  "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
  "name": "John Doe",
  "status": "contacted",
  "priority": "high",
  "estimatedValue": 10000,
  "lastContactedAt": "2026-02-02T12:30:00.000Z",
  "updatedAt": "2026-02-02T12:30:00.000Z"
}
```

---

### Delete Lead
```http
DELETE /leads/:id
x-auth-token: <your-jwt-token>
```

**Example:**
```http
DELETE /leads/65a1b2c3d4e5f6g7h8i9j0k2
x-auth-token: <your-jwt-token>
```

**Response (200):**
```json
{
  "message": "Lead removed successfully"
}
```

---

### Add Note to Lead
```http
POST /leads/:id/notes
x-auth-token: <your-jwt-token>
Content-Type: application/json

{
  "content": "Follow-up scheduled for next week"
}
```

**Example:**
```http
POST /leads/65a1b2c3d4e5f6g7h8i9j0k2/notes
x-auth-token: <your-jwt-token>
Content-Type: application/json

{
  "content": "Client requested a demo. Scheduled for Friday."
}
```

**Response (200):**
```json
{
  "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
  "name": "John Doe",
  "notes": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k5",
      "content": "Client requested a demo. Scheduled for Friday.",
      "createdBy": "admin@minicrm.com",
      "createdAt": "2026-02-02T13:00:00.000Z"
    }
  ]
}
```

---

### Delete Note from Lead
```http
DELETE /leads/:leadId/notes/:noteId
x-auth-token: <your-jwt-token>
```

**Example:**
```http
DELETE /leads/65a1b2c3d4e5f6g7h8i9j0k2/notes/65a1b2c3d4e5f6g7h8i9j0k5
x-auth-token: <your-jwt-token>
```

**Response (200):**
```json
{
  "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
  "notes": []
}
```

---

## 🔍 Query Parameters Reference

### Lead Filtering

| Parameter | Type | Values | Example |
|-----------|------|--------|---------|
| status | String | new, contacted, qualified, converted, lost | ?status=new |
| source | String | Website, Referral, Social Media, etc. | ?source=Website |
| priority | String | low, medium, high | ?priority=high |
| search | String | Any text | ?search=john |
| sortBy | String | createdAt, name, email, etc. | ?sortBy=createdAt |
| order | String | asc, desc | ?order=desc |

### Combined Example
```http
GET /leads?status=new&source=Website&priority=high&search=tech&sortBy=createdAt&order=desc
```

---

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get Leads
```bash
curl -X GET http://localhost:5000/api/leads \
  -H "x-auth-token: YOUR_JWT_TOKEN_HERE"
```

### Create Lead
```bash
curl -X POST http://localhost:5000/api/leads \
  -H "Content-Type: application/json" \
  -H "x-auth-token: YOUR_JWT_TOKEN_HERE" \
  -d '{
    "name": "Test Lead",
    "email": "lead@example.com",
    "company": "Test Company",
    "source": "Website",
    "priority": "high",
    "estimatedValue": 5000
  }'
```

---

## 📋 Postman Collection

### Import to Postman

1. Create a new collection called "Mini CRM"
2. Set collection variable `baseUrl` = `http://localhost:5000/api`
3. Set collection variable `token` = (leave empty, will be set after login)
4. Add the requests above
5. Use `{{baseUrl}}` and `{{token}}` in your requests

### Environment Setup
```json
{
  "baseUrl": "http://localhost:5000/api",
  "token": ""
}
```

---

## ❌ Error Responses

### 400 - Bad Request
```json
{
  "message": "Invalid credentials"
}
```

### 401 - Unauthorized
```json
{
  "message": "No token, authorization denied"
}
```

### 404 - Not Found
```json
{
  "message": "Lead not found"
}
```

### 500 - Server Error
```json
{
  "message": "Server error"
}
```

---

## 🎯 Test Scenarios

### Complete User Flow Test

1. **Register** → Save token
2. **Login** → Verify token works
3. **Get Current User** → Verify user data
4. **Create Lead** → Save lead ID
5. **Get All Leads** → Verify lead appears
6. **Get Single Lead** → Verify details
7. **Update Lead** → Change status to "contacted"
8. **Add Note** → Add follow-up note
9. **Get Statistics** → Verify counts
10. **Delete Note** → Remove note
11. **Delete Lead** → Clean up

### Filter & Search Test

1. Create 5 leads with different statuses
2. Test status filter
3. Test source filter
4. Test search by name
5. Test search by email
6. Test combined filters

---

## 📊 Sample Test Data

### Multiple Leads for Testing
```json
[
  {
    "name": "Alice Johnson",
    "email": "alice@company1.com",
    "company": "Tech Solutions",
    "source": "Website",
    "priority": "high",
    "estimatedValue": 15000
  },
  {
    "name": "Bob Smith",
    "email": "bob@company2.com",
    "company": "Marketing Pro",
    "source": "Referral",
    "priority": "medium",
    "estimatedValue": 8000
  },
  {
    "name": "Carol Davis",
    "email": "carol@company3.com",
    "company": "Design Studio",
    "source": "Social Media",
    "priority": "low",
    "estimatedValue": 3000
  }
]
```

---

**Happy Testing! 🧪**

For more information, see the main [README.md](README.md) documentation.
