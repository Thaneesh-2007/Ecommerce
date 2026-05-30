import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiPhone, FiUser, FiCheck } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { placeOrder } from '../../services/api';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const { cart, cartTotal, emptyCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: '', phone: '', address: '', city: '', state: '', pincode: ''
  });

  const items = cart?.products || [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    for (const key of Object.keys(form)) {
      if (!form[key]) return toast.error('All fields are required');
    }
    setLoading(true);
    try {
      await placeOrder({ shippingAddress: form });
      await emptyCart();
      toast.success('Order placed successfully! 🎉');
      navigate('/order-confirmation');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const fields = [
    { label: 'Full Name', key: 'fullName', icon: FiUser, placeholder: 'John Doe', col: 2 },
    { label: 'Phone Number', key: 'phone', icon: FiPhone, placeholder: '+91 9876543210', col: 2 },
    { label: 'Address', key: 'address', icon: FiMapPin, placeholder: '123 Main Street, Area', col: 2 },
    { label: 'City', key: 'city', icon: null, placeholder: 'Mumbai', col: 1 },
    { label: 'State', key: 'state', icon: null, placeholder: 'Maharashtra', col: 1 },
    { label: 'Pincode', key: 'pincode', icon: null, placeholder: '400001', col: 2 },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Shipping Form */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 mb-5">Shipping Information</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              {fields.map(({ label, key, icon: Icon, placeholder, col }) => (
                <div key={key} className={col === 2 ? 'col-span-2' : 'col-span-1'}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                  <div className="relative">
                    {Icon && <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />}
                    <input
                      type="text"
                      value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className={`input-field ${Icon ? 'pl-10' : ''}`}
                      placeholder={placeholder}
                    />
                  </div>
                </div>
              ))}

              <div className="col-span-2 mt-2">
                <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                  <FiCheck size={16} />
                  {loading ? 'Placing Order...' : 'Place Order'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="card p-5">
            <h2 className="font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto mb-4">
              {items.map(({ product, quantity }) => product && (
                <div key={product._id} className="flex gap-3 items-center">
                  <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/50?text=img'; }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{product.name}</p>
                    <p className="text-xs text-gray-400">Qty: {quantity}</p>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">₹{(product.price * quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Delivery</span><span className="text-green-600">{cartTotal >= 499 ? 'Free' : '₹49'}</span>
              </div>
              <div className="flex justify-between font-bold pt-2 text-gray-900">
                <span>Total</span>
                <span className="text-blue-600">₹{(cartTotal + (cartTotal >= 499 ? 0 : 49)).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
