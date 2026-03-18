import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { Home, ShoppingCart, ClipboardList } from 'lucide-react'
import { useCart } from '../context/CartContext'

const Layout = () => {
  const location = useLocation()
  const { totalCount } = useCart()

  const navItems = [
    { path: '/', icon: Home, label: '菜单' },
    { path: '/cart', icon: ShoppingCart, label: '购物车', badge: totalCount },
    { path: '/order', icon: ClipboardList, label: '下单' },
  ]

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      <header className="bg-primary text-white py-4 px-6 shadow-lg sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold">🍔 美味餐厅</h1>
          <span className="text-sm opacity-90">自助点餐系统</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="max-w-4xl mx-auto flex justify-around py-2">
          {navItems.map(({ path, icon: Icon, label, badge }) => {
            const isActive = location.pathname === path
            return (
              <Link
                key={path}
                to={path}
                className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors relative ${
                  isActive 
                    ? 'text-primary' 
                    : 'text-gray-500 hover:text-primary'
                }`}
              >
                <Icon size={24} />
                <span className="text-xs mt-1">{label}</span>
                {badge > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {badge > 99 ? '99+' : badge}
                  </span>
                )}
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

export default Layout
