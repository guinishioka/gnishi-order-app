# MongoDB Integration - Quick Start

## What's New?
Your Gnishi Order App now saves all orders to a free MongoDB database! Orders persist even after you close the app.

## 5-Minute Setup

### 1. Get MongoDB URL
- Visit [MongoDB Atlas Free](https://www.mongodb.com/cloud/atlas) (takes 1-2 minutes)
- Create account → Create cluster (M0 free tier) → Get connection string
- Copy the connection string and replace `<password>` and `<username>`

### 2. Add MongoDB URL to .env
Open `.env` file in project root and add:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gnishi-order-app?retryWrites=true&w=majority
PORT=3001
```

### 3. Run the App
```bash
npm run dev:all
```

This starts:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

### 4. Test It!
- Select a table → Add items → Checkout → Complete Order
- Order automatically saves to MongoDB!

## Project Files Changed

### New Files
- `server.ts` - Express backend with MongoDB
- `src/api/orderApi.ts` - Frontend API client
- `.env` - Environment variables (your MongoDB URL goes here)
- `MONGODB_SETUP.md` - Detailed setup guide

### Modified Files
- `src/pages/Checkout.tsx` - Now saves orders to database
- `src/styles/Checkout.css` - Added error message styling
- `package.json` - Added backend dependencies
- `vite.config.ts` - Added API URL configuration

## API Endpoints

### Save Order
```
POST /api/orders
```

### Get All Orders
```
GET /api/orders
```

### Get Table Orders
```
GET /api/orders/table/:tableNumber
```

### Update Order Status
```
PATCH /api/orders/:id
```

## Troubleshooting

**Connection Error?**
- Check your MongoDB connection string in `.env`
- Whitelist your IP in MongoDB Atlas (Network Access)
- Ensure your cluster is running

**Port 3001 already in use?**
- Change `PORT` in `.env` to another number (3002, 3003, etc.)

**CORS errors?**
- CORS is already configured - make sure both servers are running

## What's Happening Under the Hood?

1. **Frontend** (React) collects order data
2. **Checkout page** sends it to backend via HTTP POST
3. **Backend** (Express) validates and saves to MongoDB
4. **MongoDB** stores the complete order with timestamp
5. Users can view/manage orders (next feature!)

## Next Steps

You can now:
- Build an admin dashboard to view all orders
- Add order history feature
- Implement order status updates
- Deploy to production

See `MONGODB_SETUP.md` for more detailed information!
