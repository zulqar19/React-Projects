import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import "./App.css";
import ProductDetails from "./ProductDetails.jsx";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const url =
        "https://api.freeapi.app/api/v1/public/randomproducts?page=1&limit=10&inc=category%252Cprice%252Cthumbnail%252Cimages%252Ctitle%252Cid&query=mens-watches";
      const options = {
        method: "GET",
        headers: { accept: "application/json" },
      };

      try {
        const response = await fetch(url, options);
        const data = await response.json();
        const items = data.data.data || [];
        setProducts(items);
        localStorage.setItem("products", JSON.stringify(items));
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <main className="page-shell">
      <section className="page-header">
        <div>
          <h1>Discover the latest curated products</h1>
          <p className="subtitle">
            Click any card to explore full product details and images.
          </p>
        </div>
        <Link to="/" className="brand-link">
          Home
        </Link>
      </section>

      {loading ? (
        <div className="loading-panel">Loading products…</div>
      ) : (
        <section className="products-container">
          {products.map((product) => (
            <Link
              to={`/products/${product.id}`}
              state={{ product }}
              key={product.id}
              className="product-card"
            >
              <div className="product-image-wrap">
                <img src={product.thumbnail} alt={product.title} />
              </div>
              <div className="product-copy">
                <p className="product-category">{product.category}</p>
                <h2>{product.title}</h2>
                <p className="product-price">${product.price}</p>
              </div>
            </Link>
          ))}
        </section>
      )}
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products/:id" element={<ProductDetails />} />
    </Routes>
  );
}

export default App;
