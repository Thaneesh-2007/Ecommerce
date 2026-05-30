import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiShoppingCart, FiArrowLeft, FiPackage, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { PageLoader } from '../components/common/Spinner';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    getProductById(id)
      .then(({ data }) => setProduct(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) { window.location.href = '/login'; return; }
    setAdding(true);
    await addItem(product._id, qty);
    setAdding(false);
  };

  if (loading) return <PageLoader />;
  if (!product) return <div className="text-center py-20 text-gray-500">Product not found.</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <Link to="/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 text-sm mb-6 transition-colors">
        <FiArrowLeft size={14} /> Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="card overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-80 md:h-96 object-cover"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=No+Image'; }}
          />
        </div>

        {/* Details */}
        <div>
          <span className="badge bg-blue-100 text-blue-700 mb-3 inline-block">{product.category}</span>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>
          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

          <div className="flex items-center gap-2 mb-6">
            <span className="text-4xl font-bold text-blue-600">₹{product.price.toLocaleString()}</span>
          </div>

          {/* Stock */}
          <div className={`flex items-center gap-2 text-sm mb-6 ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
            {product.stock > 0 ? (
              <><FiCheckCircle /> <span className="font-medium">{product.stock} units in stock</span></>
            ) : (
              <><FiAlertCircle /> <span className="font-medium">Out of stock</span></>
            )}
          </div>

          {/* Quantity + Add to Cart */}
          {user?.role !== 'admin' && product.stock > 0 && (
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 text-lg font-medium">−</button>
                <span className="w-12 text-center text-sm font-semibold">{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 text-lg font-medium">+</button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={adding}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                <FiShoppingCart size={16} />
                {adding ? 'Adding...' : 'Add to Cart'}
              </button>
            </div>
          )}

          {!user && (
            <Link to="/login" className="btn-primary w-full flex items-center justify-center gap-2 mb-4">
              <FiShoppingCart size={16} /> Login to Buy
            </Link>
          )}

          {/* Features */}
          <div className="border-t border-gray-100 pt-6 space-y-3">
            {[['📦', 'Free delivery on orders above ₹499'], ['🔄', 'Easy 30-day returns'], ['🔒', 'Secure checkout']].map(([emoji, text]) => (
              <div key={text} className="flex items-center gap-3 text-sm text-gray-600">
                <span>{emoji}</span><span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
