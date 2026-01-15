import { Routes, Route } from "react-router-dom";
import "./App.css";
import { OrderProvider } from "./context/OrderContext";
import TableSelection from "./pages/TableSelection";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import ProductManagement from "./pages/ProductManagement";

function App() {
  return (
    <OrderProvider>
      <Routes>
        <Route path="/" element={<TableSelection />} />
        <Route path="/menu/:tableId" element={<Menu />} />
        <Route path="/cart/:tableId" element={<Cart />} />
        <Route path="/checkout/:tableId" element={<Checkout />} />
        <Route path="/admin/products" element={<ProductManagement />} />
      </Routes>
    </OrderProvider>
  );
}

export default App;
