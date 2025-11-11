'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaBoxes, FaShoppingCart, FaTags } from 'react-icons/fa';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: FaHome },
  { href: '/products', label: 'Products', icon: FaBoxes },
  { href: '/categories', label: 'Categories', icon: FaTags },
  { href: '/orders', label: 'Orders', icon: FaShoppingCart },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Online Shop</h1>
        <p className="text-sm text-gray-400">Admin Dashboard</p>
      </div>
      
      <nav>
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'hover:bg-gray-700 text-gray-300'
                  }`}
                >
                  <Icon className="text-xl" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}