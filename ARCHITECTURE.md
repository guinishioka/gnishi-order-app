# Architecture & Data Flow

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT BROWSER                           │
│                     (React + TypeScript)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────┐   ┌──────────────┐   ┌──────────────┐        │
│  │  OrderCtx   │   │  Cart State  │   │  Checkout   │        │
│  │  (Table #)  │   │  (Items)     │   │  (API Call) │        │
│  └─────────────┘   └──────────────┘   └──────────────┘        │
│         │                  │                   │               │
│         └──────────────────┼───────────────────┘               │
│                            │                                   │
│                   ┌────────▼────────┐                          │
│                   │   Order Data    │                          │
│                   │  (JSON Object)  │                          │
│                   └────────┬────────┘                          │
│                            │                                   │
└─────────────────────────────┼───────────────────────────────────┘
                              │
                HTTP POST /api/orders
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      EXPRESS SERVER                             │
│                    (Node.js + TypeScript)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │          Express Routes & Middleware                    │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │ POST   /api/orders          (Create)             │ │  │
│  │  │ GET    /api/orders          (Get All)            │ │  │
│  │  │ GET    /api/orders/table/:id (Get by Table)     │ │  │
│  │  │ PATCH  /api/orders/:id       (Update Status)    │ │  │
│  │  │ DELETE /api/orders/:id       (Delete)           │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│                   ┌──────────▼──────────┐                      │
│                   │  Mongoose Schema    │                      │
│                   │  (Order Model)      │                      │
│                   └──────────┬──────────┘                      │
│                              │                                  │
└──────────────────────────────┼──────────────────────────────────┘
                               │
              MongoDB Driver Connection
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│              MONGODB ATLAS (FREE CLOUD DATABASE)                │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  Database: gnishi-order-app                              │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  Collection: orders                                 │ │ │
│  │  │                                                     │ │ │
│  │  │  Document 1:                                       │ │ │
│  │  │  {                                                 │ │ │
│  │  │    _id: ObjectId(...),                             │ │ │
│  │  │    tableNumber: 5,                                 │ │ │
│  │  │    items: [...],                                   │ │ │
│  │  │    subtotal: 50.00,                                │ │ │
│  │  │    tax: 5.00,                                      │ │ │
│  │  │    total: 55.00,                                   │ │ │
│  │  │    status: "completed",                            │ │ │
│  │  │    createdAt: 2026-01-14T23:30:00Z                 │ │ │
│  │  │  }                                                 │ │ │
│  │  │                                                     │ │ │
│  │  │  Document 2: { ... }                               │ │ │
│  │  │  Document 3: { ... }                               │ │ │
│  │  │  ...                                                │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow - Order Creation

```
Step 1: User Interaction
─────────────────────
Customer fills cart:
  • Selects Table → OrderContext.setCurrentTable(5)
  • Adds Items  → OrderContext.addToCart(item)
  • Views Cart  → localStorage + React state

Step 2: Checkout Page
──────────────────────
User clicks "Complete Order":
  1. Collect order data:
     - tableNumber: 5
     - items: [...]
     - subtotal: $50.00
     - tax: $5.00
     - total: $55.00

  2. Call API:
     POST http://localhost:3001/api/orders
     Content-Type: application/json
     Body: { ...order data }

Step 3: Backend Processing
──────────────────────────
Express Server receives request:
  1. Parse JSON body
  2. Create Mongoose Order instance
  3. Validate data
  4. Save to MongoDB
  5. Return saved document with _id

Step 4: Database Storage
─────────────────────────
MongoDB receives insert:
  1. Generate unique _id
  2. Add timestamps (createdAt, updatedAt)
  3. Store complete order document
  4. Return confirmation

Step 5: Frontend Response
──────────────────────────
Checkout component:
  1. Receives success response
  2. Shows "Order saved!" message
  3. Clears cart via resetOrder()
  4. Redirects home
```

## Component Dependencies

```
App.tsx
├── OrderProvider (Context)
│   ├── TableSelection.tsx
│   │   └── setCurrentTable()
│   ├── Menu.tsx
│   │   ├── useOrder()
│   │   └── addToCart()
│   ├── Cart.tsx
│   │   ├── useOrder()
│   │   ├── updateQuantity()
│   │   └── removeFromCart()
│   └── Checkout.tsx (UPDATED)
│       ├── useOrder()
│       ├── createOrder() ◄── NEW API CALL
│       └── resetOrder()
└── Router
    ├── Routes
    └── Navigation
```

## File Dependencies

```
Frontend Files:
──────────────
src/pages/Checkout.tsx
  ├── imports useOrder from ../hooks/useOrder.ts
  ├── imports createOrder from ../api/orderApi.ts ◄── NEW
  ├── imports types from ../context/OrderContextType.ts
  └── imports styles from ../styles/Checkout.css

src/api/orderApi.ts ◄── NEW
  ├── exports createOrder()
  ├── exports getOrders()
  ├── exports getTableOrders()
  ├── exports updateOrderStatus()
  └── exports deleteOrder()

src/context/OrderContext.tsx
  ├── uses OrderContextType
  └── creates context provider

Backend Files:
──────────────
server.ts ◄── NEW
  ├── Express app
  ├── Mongoose connection
  ├── Order schema definition
  └── Route handlers

Environment Files:
──────────────────
.env ◄── NEW (LOCAL - NOT COMMITTED)
  └── MONGODB_URI=your_connection_string

.env.example ◄── NEW (TEMPLATE)
  └── Shows required variables
```

## Request/Response Flow

```
REQUEST: Save Order
───────────────────
POST /api/orders
Content-Type: application/json

{
  "tableNumber": 5,
  "items": [
    {
      "id": "pasta-001",
      "name": "Spaghetti Carbonara",
      "price": 14.99,
      "quantity": 2,
      "category": "Pasta",
      "description": "..."
    }
  ],
  "subtotal": 29.98,
  "tax": 2.99,
  "total": 32.97
}

RESPONSE: Order Saved
──────────────────────
HTTP 201 Created
Content-Type: application/json

{
  "_id": "67a4b2c8d9e1f2g3h4i5j6k7",
  "tableNumber": 5,
  "items": [...],
  "subtotal": 29.98,
  "tax": 2.99,
  "total": 32.97,
  "status": "pending",
  "createdAt": "2026-01-14T23:35:00.000Z",
  "updatedAt": "2026-01-14T23:35:00.000Z"
}
```

## Environment & Configuration

```
Development Setup
─────────────────
Local Machine:
  ├── Frontend: http://localhost:5173 (Vite dev server)
  ├── Backend:  http://localhost:3001 (Express server)
  └── Database: MongoDB Atlas (cloud)

Environment Variables (.env):
  ├── MONGODB_URI=mongodb+srv://...
  └── PORT=3001

Production Setup (future)
──────────────────────────
  ├── Frontend: Vercel/Netlify
  ├── Backend: Render/Railway
  └── Database: MongoDB Atlas Pro
```

## Security Considerations

```
Current Implementation
──────────────────────
✓ CORS enabled for local development
✓ Environment variables for sensitive data
✓ .gitignore prevents .env commit
✓ Mongoose schema validation

Future Improvements
───────────────────
- [ ] Add authentication (JWT)
- [ ] Validate table numbers
- [ ] Rate limiting
- [ ] Error logging
- [ ] Request validation middleware
- [ ] SQL injection protection (via Mongoose)
```

---

**This architecture allows your app to persist orders indefinitely!**
