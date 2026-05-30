import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiPackage, FiShoppingBag } from 'react-icons/fi';

const OrderConfirmationPage = () => {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <FiCheckCircle className="text-green-500 text-4xl" />
      </div>
      <h1 className="text-3xl font-bold text-gray-900 mb-3">Order Placed!</h1>
      <p className="text-gray-500 mb-8 leading-relaxed">
        Thank you for your purchase. Your order has been confirmed and is being processed.
        You'll receive updates on your order status.
      </p>

      <div className="bg-blue-50 rounded-2xl p-6 mb-8 text-left space-y-3">
        {[
          ['📦', 'Processing', 'Your order is being prepared'],
          ['🚚', 'Shipping', 'Your order will be shipped soon'],
          ['✅', 'Delivery', 'Estimated: 3-5 business days'],
        ].map(([icon, title, desc]) => (
          <div key={title} className="flex items-center gap-3">
            <span className="text-xl">{icon}</span>
            <div>
              <p className="text-sm font-semibold text-gray-800">{title}</p>
              <p className="text-xs text-gray-500">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link to="/orders" className="btn-primary inline-flex items-center gap-2">
          <FiPackage size={16} /> View My Orders
        </Link>
        <Link to="/products" className="btn-outline inline-flex items-center gap-2">
          <FiShoppingBag size={16} /> Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
