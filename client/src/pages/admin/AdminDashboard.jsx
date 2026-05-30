import React, { useState, useEffect } from 'react';
import { FiPackage, FiShoppingBag, FiUsers, FiDollarSign, FiTrendingUp } from 'react-icons/fi';
import { getDashboardStats, getAllOrders } from '../../services/api';
import AdminLayout from '../../components/admin/AdminLayout';
import OrderStatusBadge from '../../components/common/OrderStatusBadge';
import { PageLoader } from '../../components/common/Spinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboardStats(), getAllOrders()])
      .then(([statsRes, ordersRes]) => {
        setStats(statsRes.data);
        setRecentOrders(ordersRes.data.slice(0, 5));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Products', value: stats.totalProducts, icon: FiPackage, color: 'bg-blue-50 text-blue-600', bg: 'border-blue-100' },
    { label: 'Total Orders', value: stats.totalOrders, icon: FiShoppingBag, color: 'bg-green-50 text-green-600', bg: 'border-green-100' },
    { label: 'Total Users', value: stats.totalUsers, icon: FiUsers, color: 'bg-purple-50 text-purple-600', bg: 'border-purple-100' },
    { label: 'Revenue', value: `₹${stats.revenue.toLocaleString()}`, icon: FiDollarSign, color: 'bg-orange-50 text-orange-600', bg: 'border-orange-100' },
  ] : [];

  if (loading) return <AdminLayout><PageLoader /></AdminLayout>;

  return (
    <AdminLayout>
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening.</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          {statCards.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className={`bg-white rounded-2xl border p-5 hover:shadow-md transition-shadow ${bg}`}>
              <div className="flex items-center justify-between mb-3">
                <div className={`p-3 rounded-xl ${color}`}>
                  <Icon size={20} />
                </div>
                <FiTrendingUp className="text-green-400" size={16} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Order ID', 'Customer', 'Items', 'Amount', 'Date', 'Status'].map((h) => (
                    <th key={h} className="text-left py-3 px-2 text-gray-500 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-2 font-mono text-xs text-gray-400">#{order._id.slice(-8)}</td>
                    <td className="py-3 px-2 font-medium">{order.user?.name || 'N/A'}</td>
                    <td className="py-3 px-2">{order.products.length}</td>
                    <td className="py-3 px-2 font-semibold">₹{order.totalAmount.toLocaleString()}</td>
                    <td className="py-3 px-2 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 px-2"><OrderStatusBadge status={order.orderStatus} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {recentOrders.length === 0 && (
              <div className="text-center py-8 text-gray-400 text-sm">No orders yet</div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
