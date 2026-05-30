import React, { useState, useEffect } from 'react';
import { FiPackage, FiMapPin } from 'react-icons/fi';
import { getMyOrders } from '../../services/api';
import OrderStatusBadge from '../../components/common/OrderStatusBadge';
import { PageLoader } from '../../components/common/Spinner';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders()
      .then(({ data }) => setOrders(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <div className="card p-16 text-center text-gray-400">
          <FiPackage size={48} className="mx-auto mb-4 opacity-30" />
          <p className="font-medium">No orders found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="card p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs text-gray-400 font-mono">Order #{order._id.slice(-10)}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <OrderStatusBadge status={order.orderStatus} />
              </div>

              {/* Products */}
              <div className="space-y-3 mb-4">
                {order.products.map(({ product, quantity, price }) => (
                  <div key={product?._id || Math.random()} className="flex gap-3 items-center">
                    {product?.image && (
                      <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/50?text=img'; }} />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{product?.name || 'Product unavailable'}</p>
                      <p className="text-xs text-gray-400">Qty: {quantity} × ₹{price?.toLocaleString()}</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">₹{((price || 0) * quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              {/* Shipping & Total */}
              <div className="border-t border-gray-100 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FiMapPin size={13} />
                  <span>{order.shippingAddress?.city}, {order.shippingAddress?.state} — {order.shippingAddress?.pincode}</span>
                </div>
                <div className="text-sm font-bold text-gray-900">
                  Total: <span className="text-blue-600">₹{order.totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
