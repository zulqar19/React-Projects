import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import "./App.css";

function ProductDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [product, setProduct] = useState(location.state?.product || null);

  useEffect(() => {
    if (!product) {
      const stored = JSON.parse(localStorage.getItem("products") || "[]");
      const found = stored.find((item) => String(item.id) === String(id));
      if (found) {
        setProduct(found);
      }
    }
  }, [id, product]);

  if (!product) {
    return (
      <main className="page-shell detail-page">
        <div className="detail-panel detail-empty">
          <h2>Product details not available</h2>
          <p>Please return to the home page and choose another product.</p>
          <Link className="button button-secondary" to="/">
            Back to catalog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell detail-page">
      <section className="detail-panel">
        <div className="detail-headline">
          <div>
            <p className="eyebrow">Product details</p>
            <h1>{product.title}</h1>
            <p className="subtitle">A closer look at this premium product.</p>
          </div>
          <button
            className="button button-outline"
            onClick={() => navigate(-1)}
          >
            Back
          </button>
        </div>

        <div className="detail-grid">
          <div className="detail-image-card">
            <img src={product.thumbnail} alt={product.title} />
            <div className="image-badge">Category: {product.category}</div>
          </div>

          <div className="detail-copy">
            <p className="detail-price">${product.price}</p>
            <p className="detail-text">
              This product is a top seller in its category and offers a sleek,
              modern design with premium finishes. Tap the back button to
              explore more products.
            </p>
            <div className="detail-meta">
              <div>
                <span>ID</span>
                <strong>{product.id}</strong>
              </div>
              <div>
                <span>Category</span>
                <strong>{product.category}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
