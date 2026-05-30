import React, { useState, useEffect } from 'react';
import { getAllOrders, updateOrderStatus } from '../../services/api';
import AdminLayout from '../../components/admin/AdminLayout';
import OrderStatusBadge from '../../components/common/OrderStatusBadge';
import { PageLoader } from '../../components/common/Spinner';
import toast from 'react-hot-toast';

const STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await getAllOrders();
      setOrders(data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, { orderStatus: newStatus });
      setOrders((prev) => prev.map((o) => o._id === orderId ? { ...o, orderStatus: newStatus } : o));
      if (selectedOrder?._id === orderId) setSelectedOrder((prev) => ({ ...prev, orderStatus: newStatus }));
      toast.success('Status updated!');
    } catch (err) {
      toast.error('Update failed');
    }
  };

  return (
    <AdminLayout>
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
          <p className="text-gray-500 text-sm mt-0.5">{orders.length} total orders</p>
        </div>

        {loading ? <PageLoader /> : (
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {['Order ID', 'Customer', 'Items', 'Amount', 'Date', 'Status', 'Update'].map((h) => (
                      <th key={h} className="text-left py-3.5 px-4 text-gray-500 font-medium text-xs uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <button onClick={() => setSelectedOrder(order)} className="font-mono text-xs text-blue-600 hover:underline">
                          #{order._id.slice(-8)}
                        </button>
                      </td>
                      <td className="py-3 px-4 font-medium">{order.user?.name || 'N/A'}</td>
                      <td className="py-3 px-4">{order.products.length}</td>
                      <td className="py-3 px-4 font-semibold">₹{order.totalAmount.toLocaleString()}</td>
                      <td className="py-3 px-4 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="py-3 px-4"><OrderStatusBadge status={order.orderStatus} /></td>
                      <td className="py-3 px-4">
                        <select
                          value={order.orderStatus}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          {STATUSES.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {orders.length === 0 && <div className="text-center py-12 text-gray-400 text-sm">No orders yet</div>}
            </div>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900">Order Details</h2>
              <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Order ID</span><span className="font-mono text-xs">#{selectedOrder._id.slice(-10)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Customer</span><span className="font-medium">{selectedOrder.user?.name}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Email</span><span>{selectedOrder.user?.email}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Status</span><OrderStatusBadge status={selectedOrder.orderStatus} /></div>
              <div className="flex justify-between"><span className="text-gray-500">Total</span><span className="font-bold text-blue-600">₹{selectedOrder.totalAmount.toLocaleString()}</span></div>
            </div>

            <hr className="my-4 border-gray-100" />
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">Shipping Address</h3>
            <div className="bg-gray-50 rounded-xl p-3 text-sm text-gray-600 space-y-1">
              <p className="font-medium text-gray-800">{selectedOrder.shippingAddress?.fullName}</p>
              <p>{selectedOrder.shippingAddress?.phone}</p>
              <p>{selectedOrder.shippingAddress?.address}</p>
              <p>{selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} — {selectedOrder.shippingAddress?.pincode}</p>
            </div>

            <hr className="my-4 border-gray-100" />
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">Products</h3>
            <div className="space-y-2">
              {selectedOrder.products.map(({ product, quantity, price }) => (
                <div key={product?._id} className="flex justify-between items-center text-sm">
                  <span className="text-gray-700">{product?.name || 'Deleted product'} × {quantity}</span>
                  <span className="font-semibold">₹{((price || 0) * quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Update Status</label>
              <select
                value={selectedOrder.orderStatus}
                onChange={(e) => handleStatusChange(selectedOrder._id, e.target.value)}
                className="input-field text-sm"
              >
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminOrders;
