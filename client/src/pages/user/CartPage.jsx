import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { PageLoader } from '../../components/common/Spinner';

const CartPage = () => {
  const { cart, cartLoading, cartTotal, updateItem, removeItem } = useCart();
  const navigate = useNavigate();

  if (cartLoading) return <PageLoader />;

  const items = cart?.products || [];

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <FiShoppingBag size={64} className="mx-auto text-gray-200 mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn-primary inline-flex items-center gap-2">
          Start Shopping <FiArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart ({items.length} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            product && (
              <div key={product._id} className="card p-4 flex gap-4">
                <Link to={`/products/${product._id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-xl flex-shrink-0"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/100?text=img'; }}
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${product._id}`}>
                    <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors truncate">{product.name}</h3>
                  </Link>
                  <p className="text-gray-400 text-xs mt-0.5">{product.category}</p>
                  <p className="text-blue-600 font-bold mt-1">₹{product.price.toLocaleString()}</p>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity Controls */}
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button onClick={() => updateItem(product._id, quantity - 1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 font-medium">−</button>
                      <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
                      <button onClick={() => updateItem(product._id, quantity + 1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 font-medium">+</button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-gray-700">₹{(product.price * quantity).toLocaleString()}</span>
                      <button onClick={() => removeItem(product._id)} className="text-red-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition-colors">
                        <FiTrash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          ))}
        </div>

        {/* Order Summary */}
        <div>
          <div className="card p-6 sticky top-20">
            <h2 className="font-bold text-gray-900 mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal ({items.length} items)</span>
                <span>₹{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Delivery</span>
                <span className="text-green-600">{cartTotal >= 499 ? 'Free' : '₹49'}</span>
              </div>
              {cartTotal < 499 && (
                <p className="text-xs text-gray-400">Add ₹{(499 - cartTotal).toFixed(0)} more for free delivery</p>
              )}
            </div>

            <div className="border-t border-gray-100 pt-3 mb-5">
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-blue-600">₹{(cartTotal + (cartTotal >= 499 ? 0 : 49)).toLocaleString()}</span>
              </div>
            </div>

            <button onClick={() => navigate('/checkout')} className="btn-primary w-full flex items-center justify-center gap-2">
              Proceed to Checkout <FiArrowRight size={16} />
            </button>

            <Link to="/products" className="block text-center text-sm text-blue-600 hover:underline mt-3">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
