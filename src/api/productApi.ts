const API_BASE_URL = "http://localhost:3001";

export type OptionChoice = {
  value: string;
  label?: string;
  priceDelta?: number;
};

export type ProductOption = {
  key: string;
  label?: string;
  type?: "select" | "boolean" | "text" | "number";
  choices?: OptionChoice[];
};

export type Product = {
  id?: number;
  name: string;
  description?: string;
  basePrice: number;
  category?: string;
  options?: ProductOption[];
  createdAt?: string;
  updatedAt?: string;
};

export async function createProduct(
  p: Omit<Product, "id" | "createdAt" | "updatedAt">
): Promise<Product> {
  const res = await fetch(`${API_BASE_URL}/api/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(p),
  });
  if (!res.ok) throw new Error("Failed to create product");
  return res.json();
}

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE_URL}/api/products`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`${API_BASE_URL}/api/products/${id}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
}

export async function updateProduct(
  id: string,
  patch: Partial<Product>
): Promise<Product> {
  const res = await fetch(`${API_BASE_URL}/api/products/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error("Failed to update product");
  return res.json();
}

export async function deleteProduct(id: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/products/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete product");
}

export async function addOption(
  id: string,
  option: ProductOption
): Promise<Product> {
  const res = await fetch(`${API_BASE_URL}/api/products/${id}/options`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(option),
  });
  if (!res.ok) throw new Error("Failed to add option");
  return res.json();
}

export async function removeOption(id: string, key: string): Promise<Product> {
  const res = await fetch(
    `${API_BASE_URL}/api/products/${id}/options/${encodeURIComponent(key)}`,
    {
      method: "DELETE",
    }
  );
  if (!res.ok) throw new Error("Failed to remove option");
  return res.json();
}
