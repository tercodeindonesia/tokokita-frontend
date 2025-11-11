'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { productsApi, ordersApi, categoriesApi } from '@/lib/api';
import { FaBoxes, FaShoppingCart, FaTags, FaDollarSign } from 'react-icons/fa';

export default function Home() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalCategories: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [productsRes, ordersRes, categoriesRes] = await Promise.all([
        productsApi.getAll(),
        ordersApi.getAll(),
        categoriesApi.getAll(),
      ]);

      const totalRevenue = ordersRes.data.reduce(
        (sum: number, order: any) => sum + Number(order.totalAmount),
        0
      );

      setStats({
        totalProducts: productsRes.data.length,
        totalOrders: ordersRes.data.length,
        totalCategories: categoriesRes.data.length,
        totalRevenue,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: FaBoxes,
      color: 'bg-blue-500',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: FaShoppingCart,
      color: 'bg-green-500',
    },
    {
      title: 'Categories',
      value: stats.totalCategories,
      icon: FaTags,
      color: 'bg-purple-500',
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toFixed(2)}`,
      icon: FaDollarSign,
      color: 'bg-yellow-500',
    },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-gray-100">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600">Welcome to your online shop dashboard</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="bg-white rounded-lg shadow-md p-6 flex items-center"
              >
                <div className={`${card.color} p-4 rounded-lg mr-4`}>
                  <Icon className="text-3xl text-white" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">{card.title}</p>
                  <p className="text-2xl font-bold text-gray-800">{card.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/products"
              className="border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white rounded-lg p-4 text-center font-semibold transition-colors"
            >
              Manage Products
            </a>
            <a
              href="/categories"
              className="border-2 border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white rounded-lg p-4 text-center font-semibold transition-colors"
            >
              Manage Categories
            </a>
            <a
              href="/orders"
              className="border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white rounded-lg p-4 text-center font-semibold transition-colors"
            >
              View Orders
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}