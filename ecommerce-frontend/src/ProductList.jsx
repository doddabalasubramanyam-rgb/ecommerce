function ProductList({ products, onDelete }) {
  return (
    <div>
      <h2>Product List</h2>

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - ₹{product.price} - Qty: {product.quantity}
            <button onClick={() => onDelete(product.id)}> Delete </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;