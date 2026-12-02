import { useEffect, useState } from 'react';
import api from '../api';

export default function Products() {
  // Store the product list, loading status, and any error message
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch products from the backend API once when the page loads
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/product');
        setProducts(res.data.product || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            'Failed to load products.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div className="container mt-4">Loading products...</div>;
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Products</h2>

      {products.length === 0 ? (
        <p className="text-muted">No products found.</p>
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-md-4 col-lg-3" key={product._id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                  style={{ height: '180px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text text-muted small">
                    {product.description}
                  </p>
                  <div className="mt-auto">
                    <p className="fw-bold fs-5 mb-1">₹{product.price}</p>
                    <small className="text-muted">
                      {product.stock > 0
                        ? `In stock: ${product.stock}`
                        : 'Out of stock'}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
