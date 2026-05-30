import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShoppingBag, FiTruck, FiShield, FiStar } from 'react-icons/fi';
import { getProducts } from '../services/api';
import ProductCard from '../components/product/ProductCard';
import { PageLoader } from '../components/common/Spinner';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Beauty', 'Food'];

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts({ limit: 8 })
      .then(({ data }) => setFeaturedProducts(data.products))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm mb-6">
              <FiStar className="text-yellow-300" />
              <span>Trusted by 10,000+ customers</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Shop the <span className="text-yellow-300">Best</span> Products Online
            </h1>
            <p className="text-lg text-blue-100 mb-8 leading-relaxed">
              Discover thousands of premium products at unbeatable prices. From electronics to fashion — we've got it all.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products" className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors">
                <FiShoppingBag size={18} />
                Shop Now
                <FiArrowRight size={16} />
              </Link>
              <Link to="/register" className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/10 transition-colors">
                Get Started Free
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-3 gap-6 text-center">
              {[['10K+', 'Happy Customers'], ['5K+', 'Products'], ['99%', 'Satisfaction']].map(([val, label]) => (
                <div key={label}>
                  <div className="text-2xl font-bold">{val}</div>
                  <div className="text-blue-200 text-sm">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: FiTruck, title: 'Free Shipping', desc: 'On orders above ₹499', color: 'text-blue-600 bg-blue-50' },
              { icon: FiShield, title: 'Secure Payment', desc: '100% secure transactions', color: 'text-green-600 bg-green-50' },
              { icon: FiStar, title: 'Top Quality', desc: 'Curated premium products', color: 'text-purple-600 bg-purple-50' },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="flex items-center gap-4 p-5 rounded-2xl border border-gray-100 hover:shadow-sm transition-shadow">
                <div className={`p-3 rounded-xl ${color}`}>
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{title}</h3>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
            <p className="text-gray-500 text-sm mt-1">Browse through our wide selection</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/products?category=${cat}`}
              className="card p-4 text-center hover:border-blue-200 hover:shadow-md transition-all group"
            >
              <span className="text-2xl mb-2 block">
                {cat === 'Electronics' ? '📱' : cat === 'Clothing' ? '👕' : cat === 'Books' ? '📚' :
                  cat === 'Home & Garden' ? '🏡' : cat === 'Sports' ? '⚽' : cat === 'Toys' ? '🧸' :
                  cat === 'Beauty' ? '💄' : '🍕'}
              </span>
              <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
            <p className="text-gray-500 text-sm mt-1">Handpicked just for you</p>
          </div>
          <Link to="/products" className="text-blue-600 text-sm font-semibold hover:underline flex items-center gap-1">
            View All <FiArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <PageLoader />
        ) : featuredProducts.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <FiShoppingBag size={48} className="mx-auto mb-4 opacity-30" />
            <p>No products available yet.</p>
            <p className="text-sm mt-1">Check back soon or add some via the admin panel.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
