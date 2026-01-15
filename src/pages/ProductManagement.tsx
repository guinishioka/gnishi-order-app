import { useEffect, useState } from "react";
import {
  createProduct,
  getProducts,
  deleteProduct,
  type Product,
  type ProductOption,
  type OptionChoice,
} from "../api/productApi";
import "../styles/ProductManagement.css";

export default function ProductManagement() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    basePrice: 0,
    category: "",
  });

  const [options, setOptions] = useState<ProductOption[]>([]);
  const [currentOption, setCurrentOption] = useState<ProductOption>({
    key: "",
    label: "",
    type: "select",
    choices: [],
  });
  const [currentChoice, setCurrentChoice] = useState<OptionChoice>({
    value: "",
    label: "",
    priceDelta: 0,
  });

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddChoice = () => {
    if (!currentChoice.value) {
      alert("Choice value is required");
      return;
    }
    setCurrentOption({
      ...currentOption,
      choices: [...(currentOption.choices || []), { ...currentChoice }],
    });
    setCurrentChoice({ value: "", label: "", priceDelta: 0 });
  };

  const handleRemoveChoice = (index: number) => {
    const updated = [...(currentOption.choices || [])];
    updated.splice(index, 1);
    setCurrentOption({ ...currentOption, choices: updated });
  };

  const handleAddOption = () => {
    if (!currentOption.key) {
      alert("Option key is required");
      return;
    }
    setOptions([...options, { ...currentOption }]);
    setCurrentOption({
      key: "",
      label: "",
      type: "select",
      choices: [],
    });
  };

  const handleRemoveOption = (index: number) => {
    const updated = [...options];
    updated.splice(index, 1);
    setOptions(updated);
  };

  const handleCreateProduct = async () => {
    if (!formData.name || !formData.basePrice) {
      alert("Name and base price are required");
      return;
    }

    try {
      setLoading(true);
      await createProduct({
        ...formData,
        basePrice: Number(formData.basePrice),
        options,
      });
      setFormData({ name: "", description: "", basePrice: 0, category: "" });
      setOptions([]);
      alert("Product created successfully!");
      fetchProducts();
    } catch (error) {
      console.error("Failed to create product:", error);
      alert("Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    try {
      setLoading(true);
      await deleteProduct(String(id));
      fetchProducts();
      alert("Product deleted successfully!");
    } catch (error) {
      console.error("Failed to delete product:", error);
      alert("Failed to delete product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-management-container">
      <div className="form-section">
        <h2>Create New Product</h2>

        <div className="form-group">
          <label>Product Name *</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., Espresso"
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="Product description"
          />
        </div>

        <div className="form-group">
          <label>Base Price *</label>
          <input
            type="number"
            value={formData.basePrice}
            onChange={(e) =>
              setFormData({ ...formData, basePrice: Number(e.target.value) })
            }
            placeholder="0.00"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <input
            type="text"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            placeholder="e.g., Coffee"
          />
        </div>

        <div className="options-section">
          <h3>Add Options</h3>

          <div className="form-group">
            <label>Option Key *</label>
            <input
              type="text"
              value={currentOption.key}
              onChange={(e) =>
                setCurrentOption({ ...currentOption, key: e.target.value })
              }
              placeholder="e.g., size, temperature"
            />
          </div>

          <div className="form-group">
            <label>Option Label</label>
            <input
              type="text"
              value={currentOption.label}
              onChange={(e) =>
                setCurrentOption({ ...currentOption, label: e.target.value })
              }
              placeholder="Display name"
            />
          </div>

          <div className="form-group">
            <label>Option Type</label>
            <select
              value={currentOption.type}
              onChange={(e) =>
                setCurrentOption({
                  ...currentOption,
                  type: e.target.value as any,
                })
              }
            >
              <option value="select">Select</option>
              <option value="boolean">Boolean</option>
              <option value="text">Text</option>
              <option value="number">Number</option>
            </select>
          </div>

          <div className="choices-section">
            <h4>Choices</h4>
            <div className="form-group">
              <label>Choice Value *</label>
              <input
                type="text"
                value={currentChoice.value}
                onChange={(e) =>
                  setCurrentChoice({ ...currentChoice, value: e.target.value })
                }
                placeholder="e.g., small, medium, large"
              />
            </div>

            <div className="form-group">
              <label>Choice Label</label>
              <input
                type="text"
                value={currentChoice.label}
                onChange={(e) =>
                  setCurrentChoice({ ...currentChoice, label: e.target.value })
                }
                placeholder="Display name"
              />
            </div>

            <div className="form-group">
              <label>Price Delta</label>
              <input
                type="number"
                value={currentChoice.priceDelta}
                onChange={(e) =>
                  setCurrentChoice({
                    ...currentChoice,
                    priceDelta: Number(e.target.value),
                  })
                }
                placeholder="0.00"
                step="0.01"
              />
            </div>

            <button
              className="btn-secondary"
              onClick={handleAddChoice}
              disabled={loading}
            >
              Add Choice
            </button>

            <div className="choices-list">
              {currentOption.choices?.map((choice, idx) => (
                <div key={idx} className="choice-tag">
                  <span>
                    {choice.label || choice.value}
                    {choice.priceDelta ? ` (+$${choice.priceDelta})` : ""}
                  </span>
                  <button
                    className="btn-remove"
                    onClick={() => handleRemoveChoice(idx)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button
            className="btn-secondary"
            onClick={handleAddOption}
            disabled={loading || !currentOption.key}
          >
            Add Option
          </button>

          <div className="options-list">
            {options.map((opt, idx) => (
              <div key={idx} className="option-tag">
                <span>
                  {opt.label || opt.key} ({opt.choices?.length || 0} choices)
                </span>
                <button
                  className="btn-remove"
                  onClick={() => handleRemoveOption(idx)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          className="btn-primary"
          onClick={handleCreateProduct}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Product"}
        </button>
      </div>

      <div className="products-section">
        <h2>Products</h2>
        {loading && <p>Loading...</p>}
        <div className="products-list">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <h3>{product.name}</h3>
              {product.description && <p>{product.description}</p>}
              <p className="price">${product.basePrice.toFixed(2)}</p>
              {product.category && (
                <p className="category">{product.category}</p>
              )}
              {product.options &&
                Array.isArray(product.options) &&
                product.options.length > 0 && (
                  <div className="product-options">
                    <p className="options-label">Options:</p>
                    {product.options.map((opt: any, idx: number) => (
                      <span key={idx} className="option-badge">
                        {opt.label || opt.key}
                      </span>
                    ))}
                  </div>
                )}
              <button
                className="btn-delete"
                onClick={() => handleDeleteProduct(product.id!)}
                disabled={loading}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
