# Backend Integration Contracts

## Database Setup
- **Database**: MySQL with Prisma ORM
- **Connection**: mysql://root:Sravanth%4001@localhost:3306/portfolio

## Data Models

### ContactMessage
```
- id: String (UUID, Primary Key)
- name: String
- email: String
- message: Text
- createdAt: DateTime
```

## API Endpoints

### POST /api/contact
**Purpose**: Submit contact form message
**Request Body**:
```json
{
  "name": "string",
  "email": "string",
  "message": "string"
}
```
**Response Success (201)**:
```json
{
  "success": true,
  "message": "Message sent successfully",
  "id": "uuid"
}
```
**Response Error (400/500)**:
```json
{
  "success": false,
  "error": "Error message"
}
```

### GET /api/contact
**Purpose**: Retrieve all contact messages (for admin)
**Response**:
```json
{
  "messages": [
    {
      "id": "uuid",
      "name": "string",
      "email": "string",
      "message": "string",
      "createdAt": "datetime"
    }
  ]
}
```

## Frontend Integration

### Contact Form (Contact.js)
- **Current State**: Mock implementation with setTimeout
- **Changes Needed**:
  - Replace mock with actual API call to `/api/contact`
  - Use axios to POST form data
  - Handle loading, success, and error states
  - Display appropriate user feedback

### Files to Modify
1. `/app/backend/server.py` - Add Prisma client and contact endpoints
2. `/app/frontend/src/components/Contact.js` - Integrate with backend API

## Implementation Steps
1. ✅ Install Prisma and dependencies
2. ✅ Initialize Prisma with MySQL
3. ✅ Create Prisma schema
4. ✅ Run migrations
5. ✅ Update backend with Prisma client
6. ✅ Create contact API endpoints
7. ✅ Update frontend Contact component
8. ✅ Test backend endpoints
9. ✅ Test full flow
