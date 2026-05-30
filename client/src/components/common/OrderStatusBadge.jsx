import React from 'react';

const statusConfig = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Processing: 'bg-blue-100 text-blue-700',
  Shipped: 'bg-purple-100 text-purple-700',
  Delivered: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
};

const OrderStatusBadge = ({ status }) => {
  return (
    <span className={`badge ${statusConfig[status] || 'bg-gray-100 text-gray-700'}`}>
      {status}
    </span>
  );
};

export default OrderStatusBadge;
