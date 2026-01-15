import type { MenuItem } from "../context/OrderContextType";

export const menuData: MenuItem[] = [
  // Appetizers
  {
    id: "1",
    name: "Spring Rolls",
    description: "Crispy spring rolls with sweet sauce",
    price: 6.99,
    category: "Appetizers",
  },
  {
    id: "2",
    name: "Chicken Wings",
    description: "Spicy buffalo wings",
    price: 8.99,
    category: "Appetizers",
  },
  {
    id: "3",
    name: "Hummus Platter",
    description: "Fresh hummus with pita bread",
    price: 7.99,
    category: "Appetizers",
  },

  // Main Courses
  {
    id: "4",
    name: "Grilled Salmon",
    description: "Fresh salmon fillet with lemon butter sauce",
    price: 18.99,
    category: "Main Courses",
  },
  {
    id: "5",
    name: "Pasta Carbonara",
    description: "Classic Italian pasta with cream and bacon",
    price: 15.99,
    category: "Main Courses",
  },
  {
    id: "6",
    name: "Beef Steak",
    description: "Grilled beef steak with vegetables",
    price: 24.99,
    category: "Main Courses",
  },
  {
    id: "7",
    name: "Chicken Teriyaki",
    description: "Japanese style glazed chicken",
    price: 14.99,
    category: "Main Courses",
  },

  // Desserts
  {
    id: "8",
    name: "Chocolate Cake",
    description: "Rich chocolate cake with frosting",
    price: 7.99,
    category: "Desserts",
  },
  {
    id: "9",
    name: "Cheesecake",
    description: "New York style cheesecake",
    price: 8.99,
    category: "Desserts",
  },
  {
    id: "10",
    name: "Tiramisu",
    description: "Italian mascarpone dessert",
    price: 7.99,
    category: "Desserts",
  },

  // Beverages
  {
    id: "11",
    name: "Iced Tea",
    description: "Refreshing iced tea",
    price: 3.99,
    category: "Beverages",
  },
  {
    id: "12",
    name: "Soft Drink",
    description: "Choice of cola, sprite, or lemonade",
    price: 2.99,
    category: "Beverages",
  },
  {
    id: "13",
    name: "Coffee",
    description: "Espresso or Americano",
    price: 4.99,
    category: "Beverages",
  },
];
