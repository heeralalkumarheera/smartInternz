# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Endpoints

### 1. Health Check

**GET** `/`

Check if the API is running.

**Response:**
```json
{
  "message": "Natural Language Interface for MongoDB API",
  "version": "1.0.0",
  "status": "running"
}
```

---

### 2. Process Natural Language Query

**POST** `/api/query/process`

Convert natural language to MongoDB query and execute it.

**Request Body:**
```json
{
  "query": "Show all customers from Delhi",
  "sessionId": "optional-session-id"
}
```

**Response (Success):**
```json
{
  "success": true,
  "query": {
    "natural": "Show all customers from Delhi",
    "collection": "customers",
    "operation": "find",
    "mongoQuery": { "city": "Delhi" },
    "explanation": "Retrieves all customers from Delhi"
  },
  "results": {
    "headers": ["_id", "name", "city", "email"],
    "rows": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "city": "Delhi",
        "email": "john@example.com"
      }
    ],
    "total": 1,
    "displayed": 1
  },
  "metadata": {
    "totalCount": 1,
    "displayedCount": 1,
    "collection": "customers",
    "hasMore": false
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Could not understand the query",
  "clarification": "Do you want to see customers from Delhi only?",
  "suggestion": "Try rephrasing your question"
}
```

---

### 3. Get Collections

**GET** `/api/query/collections`

Get all available MongoDB collections and their schemas.

**Response:**
```json
{
  "success": true,
  "collections": [
    {
      "name": "customers",
      "fields": ["_id", "name", "city", "email", "age"],
      "documentCount": "Has data"
    },
    {
      "name": "products",
      "fields": ["_id", "name", "price", "category"],
      "documentCount": "Has data"
    }
  ],
  "count": 2
}
```

---

### 4. Get Saved Templates

**GET** `/api/query/templates`

Retrieve all saved query templates.

**Response:**
```json
{
  "success": true,
  "templates": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Monthly Sales Report",
      "query": "Show total sales for last month",
      "description": "Get sales summary for the previous month",
      "usageCount": 5,
      "createdAt": "2024-01-15T10:00:00.000Z",
      "lastUsed": "2024-01-20T15:30:00.000Z"
    }
  ],
  "count": 1
}
```

---

### 5. Save Query Template

**POST** `/api/query/templates`

Save a new query template for reuse.

**Request Body:**
```json
{
  "name": "Delhi Customers",
  "query": "Show all customers from Delhi",
  "description": "List of all customers in Delhi region"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Template saved successfully",
  "template": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Delhi Customers",
    "query": "Show all customers from Delhi",
    "description": "List of all customers in Delhi region",
    "usageCount": 0,
    "createdAt": "2024-01-20T10:00:00.000Z"
  }
}
```

---

### 6. Delete Query Template

**DELETE** `/api/query/templates/:id`

Delete a saved template by ID.

**Parameters:**
- `id` (path parameter): Template ID

**Response:**
```json
{
  "success": true,
  "message": "Template deleted successfully"
}
```

---

## Query Examples

### Simple Find
```
Natural: "Show all customers"
MongoDB: db.customers.find({})
```

### Filtered Find
```
Natural: "Find customers from Delhi"
MongoDB: db.customers.find({ city: "Delhi" })
```

### Count Operation
```
Natural: "How many products do we have?"
MongoDB: db.products.count({})
```

### Greater Than
```
Natural: "Show products with price greater than 1000"
MongoDB: db.products.find({ price: { $gt: 1000 } })
```

### Top N Results
```
Natural: "Show top 5 customers"
MongoDB: db.customers.find({}).limit(5)
```

### Sorting
```
Natural: "List products by price from high to low"
MongoDB: db.products.find({}).sort({ price: -1 })
```

---

## Error Codes

| Status Code | Description |
|------------|-------------|
| 200 | Success |
| 400 | Bad Request (invalid query) |
| 404 | Collection not found |
| 500 | Internal Server Error |
| 503 | Database connection error |

---

## Rate Limiting

Currently no rate limiting is implemented. For production use, consider adding rate limiting middleware.

---

## Authentication

Currently no authentication is required. For production use, implement JWT or OAuth authentication.

---

## CORS

The API allows requests from:
- `http://localhost:3000` (default frontend)
- Configure additional origins in `.env` file

---

## Best Practices

1. **Query Length**: Keep queries under 500 characters
2. **Session Management**: Use consistent sessionId for context-aware queries
3. **Error Handling**: Always check the `success` field in responses
4. **Collection Names**: Ensure collections exist before querying
5. **API Keys**: Never expose API keys in client-side code

---

## Example Usage (JavaScript)

```javascript
// Process a natural language query
async function queryDatabase(naturalLanguage) {
  const response = await fetch('http://localhost:5000/api/query/process', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: naturalLanguage,
      sessionId: 'user-123'
    })
  });
  
  const data = await response.json();
  
  if (data.success) {
    console.log('Results:', data.results);
  } else {
    console.error('Error:', data.message);
  }
}

// Usage
queryDatabase('Show all customers from Delhi');
```

---

## Testing with cURL

```bash
# Test health check
curl http://localhost:5000/

# Process a query
curl -X POST http://localhost:5000/api/query/process \
  -H "Content-Type: application/json" \
  -d '{"query": "Show all customers"}'

# Get collections
curl http://localhost:5000/api/query/collections

# Get templates
curl http://localhost:5000/api/query/templates
```

---

## Support

For API issues or questions, refer to the main README.md or check the backend logs.
