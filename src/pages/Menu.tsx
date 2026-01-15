import { useParams, useNavigate } from "react-router-dom";
import { useOrder } from "../hooks/useOrder";
import { menuData } from "../data/menu";
import "../styles/Menu.css";

export default function Menu() {
  const { tableId } = useParams<{ tableId: string }>();
  const navigate = useNavigate();
  const { addToCart, getCartCount } = useOrder();

  const categories = Array.from(new Set(menuData.map((item) => item.category)));

  return (
    <div className="menu-container">
      <header className="menu-header">
        <div className="menu-header-left">
          <h1>Restaurant Menu</h1>
          <p className="table-info">Table {tableId}</p>
        </div>
        <button
          className="cart-button"
          onClick={() => navigate(`/cart/${tableId}`)}
        >
          🛒 Cart ({getCartCount()})
        </button>
      </header>

      <div className="menu-content">
        {categories.map((category) => (
          <div key={category} className="menu-category">
            <h2>{category}</h2>
            <div className="items-grid">
              {menuData
                .filter((item) => item.category === category)
                .map((item) => (
                  <div key={item.id} className="menu-item">
                    <div className="item-info">
                      <h3>{item.name}</h3>
                      <p className="description">{item.description}</p>
                      <p className="price">${item.price.toFixed(2)}</p>
                    </div>
                    <button
                      className="add-button"
                      onClick={() => addToCart(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
