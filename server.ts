import express, { Request, Response } from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

const prisma = new PrismaClient();

// Routes

// Root health check
app.get("/", (_req: Request, res: Response) => {
  res.json({ status: "Server is running", api: "http://localhost:3001/api" });
});

// Health check endpoint
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "Server is running", timestamp: new Date() });
});

// Get all orders
app.get("/api/orders", async (_req: Request, res: Response) => {
  try {
    const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" } });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

// Get orders for a specific table
app.get("/api/orders/table/:tableNumber", async (req: Request, res: Response) => {
  try {
    const tableNumber = parseInt(req.params.tableNumber);
    const orders = await prisma.order.findMany({ where: { tableNumber }, orderBy: { createdAt: "desc" } });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch orders for table" });
  }
});

// Create a new order
app.post("/api/orders", async (req: Request, res: Response) => {
  try {
    const { tableNumber, items, subtotal, tax, total, notes } = req.body;
    const order = await prisma.order.create({
      data: { tableNumber, items, subtotal, tax, total, notes },
    });
    res.status(201).json(order);
  } catch (error) {
    console.error("Failed to create order:", error);
    res.status(500).json({ error: "Failed to create order" });
  }
});

// Update order status
app.patch("/api/orders/:id", async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const id = parseInt(req.params.id);
    const order = await prisma.order.update({ where: { id }, data: { status } });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: "Failed to update order" });
  }
});

// Delete an order
app.delete("/api/orders/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.order.delete({ where: { id } });
    res.json({ message: "Order deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete order" });
  }
});

// --- Product routes ---

// Create product (auto-increment SKU)
app.post("/api/products", async (req: Request, res: Response) => {
  try {
    const { name, description, basePrice, category, options } = req.body;
    const product = await prisma.product.create({
      data: { name, description, basePrice, category, options },
    });
    res.status(201).json(product);
  } catch (error) {
    console.error("Failed to create product:", error);
    res.status(500).json({ error: "Failed to create product" });
  }
});

// Get all products
app.get("/api/products", async (_req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// Get product by id
app.get("/api/products/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

// Update product (partial)
app.patch("/api/products/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const updated = await prisma.product.update({ where: { id }, data: req.body });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Failed to update product" });
  }
});

// Add an option to product
app.post("/api/products/:id/options", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const option = req.body;
    const product = await prisma.product.findUnique({ where: { id } });
    const options = (product?.options as any[]) || [];
    options.push(option);
    const updated = await prisma.product.update({ where: { id }, data: { options } });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Failed to add option" });
  }
});

// Remove an option by key
app.delete("/api/products/:id/options/:key", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const key = req.params.key;
    const product = await prisma.product.findUnique({ where: { id } });
    const options = (product?.options as any[]) || [];
    const filtered = options.filter((o) => o.key !== key);
    const updated = await prisma.product.update({ where: { id }, data: { options: filtered } });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Failed to remove option" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
