import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiEye } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const { user } = useAuth();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!user) {
      window.location.href = '/login';
      return;
    }
    addItem(product._id);
  };

  return (
    <div className="card group overflow-hidden">
      {/* Image */}
      <Link to={`/products/${product._id}`}>
        <div className="relative overflow-hidden bg-gray-50 h-52">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
          />
          <div className="absolute top-3 left-3">
            <span className="badge bg-blue-100 text-blue-700">{product.category}</span>
          </div>
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-red-500 text-white text-sm font-semibold px-3 py-1 rounded-full">Out of Stock</span>
            </div>
          )}
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <Link to={`/products/${product._id}`} className="bg-white text-gray-800 p-2.5 rounded-full shadow-lg mr-2 hover:bg-blue-600 hover:text-white transition-colors">
              <FiEye size={16} />
            </Link>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link to={`/products/${product._id}`}>
          <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-1 mb-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-500 text-xs line-clamp-2 mb-3">{product.description}</p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-blue-600">₹{product.price.toLocaleString()}</span>
            <p className="text-xs text-gray-400 mt-0.5">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
          </div>
          {user?.role !== 'admin' && (
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex items-center gap-1.5 bg-blue-600 text-white text-sm px-3 py-2 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FiShoppingCart size={14} />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
