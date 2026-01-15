import { useNavigate } from "react-router-dom";
import { useOrder } from "../hooks/useOrder";
import "../styles/TableSelection.css";

export default function TableSelection() {
  const navigate = useNavigate();
  const { setCurrentTable } = useOrder();

  const handleTableSelect = (tableNumber: number) => {
    setCurrentTable(tableNumber);
    navigate(`/menu/${tableNumber}`);
  };

  const tables = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="table-selection-container">
      <div className="table-selection-header">
        <h1>Select Your Table</h1>
        <button className="btn-admin" onClick={() => navigate("/admin/products")}>
          ⚙️ Manage Products
        </button>
      </div>
      <p>Choose a table to begin ordering</p>
      <div className="tables-grid">
        {tables.map((table) => (
          <button
            key={table}
            className="table-button"
            onClick={() => handleTableSelect(table)}
          >
            Table {table}
          </button>
        ))}
      </div>
    </div>
  );
}
