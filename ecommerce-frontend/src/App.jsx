import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const fetchProducts = async () => {
    const response = await axios.get("http://localhost:8080/api/products");
    setProducts(response.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async () => {
    if (!name || !price || !quantity) {
      alert("Please fill required fields");
      return;
    }

    await axios.post("http://localhost:8080/api/products", {
      name,
      description,
      price,
      quantity,
    });

    setName("");
    setDescription("");
    setPrice("");
    setQuantity("");
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:8080/api/products/${id}`);
    fetchProducts();
  };

  return (
    <div className="container">
      <h1 className="title">🛒 Ecommerce Product Management</h1>

      <div className="card">
        <h2>Add Product</h2>

        <div className="form-group">
          <input
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            placeholder="Quantity"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button className="btn-primary" onClick={addProduct}>
          Add Product
        </button>
      </div>

      <div className="card">
        <h2>Product List</h2>

        {products.length === 0 ? (
          <p className="empty">No products available</p>
        ) : (
          <ul className="product-list">
            {products.map((product) => (
              <li key={product.id} className="product-item">
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <span>₹ {product.price}</span>
                  <span> | Qty: {product.quantity}</span>
                </div>

                <button
                  className="btn-danger"
                  onClick={() => deleteProduct(product.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;