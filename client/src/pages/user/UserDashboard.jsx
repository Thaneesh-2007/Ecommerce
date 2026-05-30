import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiClock, FiCheckCircle, FiShoppingBag } from 'react-icons/fi';
import { getMyOrders } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import OrderStatusBadge from '../../components/common/OrderStatusBadge';
import { PageLoader } from '../../components/common/Spinner';

const UserDashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders()
      .then(({ data }) => setOrders(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const total = orders.length;
  const active = orders.filter((o) => ['Pending', 'Processing', 'Shipped'].includes(o.orderStatus)).length;
  const completed = orders.filter((o) => o.orderStatus === 'Delivered').length;

  const stats = [
    { label: 'Total Orders', value: total, icon: FiPackage, color: 'bg-blue-50 text-blue-600' },
    { label: 'Active Orders', value: active, icon: FiClock, color: 'bg-yellow-50 text-yellow-600' },
    { label: 'Completed', value: completed, icon: FiCheckCircle, color: 'bg-green-50 text-green-600' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back, <span className="font-medium text-gray-700">{user?.name}</span> 👋</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-5 flex items-center gap-4">
            <div className={`p-3 rounded-xl ${color}`}>
              <Icon size={22} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-gray-900">Recent Orders</h2>
          <Link to="/orders" className="text-sm text-blue-600 hover:underline">View All</Link>
        </div>

        {loading ? <PageLoader /> : orders.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <FiShoppingBag size={40} className="mx-auto mb-3 opacity-30" />
            <p>No orders yet</p>
            <Link to="/products" className="text-blue-600 text-sm hover:underline mt-1 inline-block">Start shopping!</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 text-gray-500 font-medium">Order ID</th>
                  <th className="text-left py-3 text-gray-500 font-medium">Items</th>
                  <th className="text-left py-3 text-gray-500 font-medium">Amount</th>
                  <th className="text-left py-3 text-gray-500 font-medium">Date</th>
                  <th className="text-left py-3 text-gray-500 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 font-mono text-xs text-gray-500">#{order._id.slice(-8)}</td>
                    <td className="py-3">{order.products.length} item(s)</td>
                    <td className="py-3 font-semibold">₹{order.totalAmount.toLocaleString()}</td>
                    <td className="py-3 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="py-3"><OrderStatusBadge status={order.orderStatus} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
