import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then((res) => res.json())
      .then((data) => {
        const filteredProducts = data.products
          .filter((prod) => prod.price >= 10)
          .sort((a, b) => a.id - b.id); // ensure ID starts from 1

        setProducts(filteredProducts);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const usdToInr = (usd) => (usd * 83).toFixed(2);

  const openImage = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (loading) {
    return <h2 className="center">Loading...</h2>;
  }

  return (
    <div className="container">
      <h2 className="title">Products (Price ≥ 10 USD)</h2>

      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price (₹)</th>
            <th>Rating</th>
            <th>Discount %</th>
            <th>Return Policy</th>
            <th>Shipping Info</th>
            <th>Thumbnail</th>
          </tr>
        </thead>

        <tbody>
          {products.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.title}</td>
              <td className="price">₹{usdToInr(prod.price)}</td>
              <td>⭐ {prod.rating}</td>
              <td>{prod.discountPercentage}%</td>
              <td>7 Days Return</td>
              <td>Free Shipping</td>
              <td>
                <img
                  src={prod.thumbnail}
                  alt={prod.title}
                  className="product-img"
                  onClick={() => openImage(prod.thumbnail)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
