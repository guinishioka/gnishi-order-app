import type { CartItem } from "../context/OrderContextType";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export interface Order {
  _id?: string;
  tableNumber: number;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: "pending" | "completed" | "cancelled";
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export async function createOrder(
  tableNumber: number,
  items: CartItem[],
  subtotal: number,
  tax: number,
  total: number,
  notes?: string
): Promise<Order> {
  const response = await fetch(`${API_BASE_URL}/api/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      tableNumber,
      items,
      subtotal,
      tax,
      total,
      notes,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to create order");
  }

  return response.json();
}

export async function getOrders(): Promise<Order[]> {
  const response = await fetch(`${API_BASE_URL}/api/orders`);

  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }

  return response.json();
}

export async function getTableOrders(tableNumber: number): Promise<Order[]> {
  const response = await fetch(
    `${API_BASE_URL}/api/orders/table/${tableNumber}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch orders for table");
  }

  return response.json();
}

export async function updateOrderStatus(
  orderId: string,
  status: "pending" | "completed" | "cancelled"
): Promise<Order> {
  const response = await fetch(`${API_BASE_URL}/api/orders/${orderId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    throw new Error("Failed to update order");
  }

  return response.json();
}

export async function deleteOrder(orderId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/orders/${orderId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete order");
  }
}
