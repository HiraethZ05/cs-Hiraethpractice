import React from 'react'
import { Plus, Minus } from 'lucide-react'
import { useCart } from '../context/CartContext'

const MenuItem = ({ item }) => {
  const { cartItems, addToCart, updateQuantity } = useCart()
  const cartItem = cartItems.find(i => i.id === item.id)
  const quantity = cartItem?.quantity || 0

  const handleAdd = () => {
    addToCart(item)
  }

  const handleMinus = () => {
    if (quantity > 0) {
      updateQuantity(item.id, quantity - 1)
    }
  }

  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg ${
      !item.isAvailable ? 'opacity-60' : ''
    }`}>
      <div className="relative h-40 bg-gray-200">
        <img 
          src={item.imageUrl || '/placeholder-food.jpg'} 
          alt={item.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x200?text=' + encodeURIComponent(item.name)
          }}
        />
        {!item.isAvailable && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">已售罄</span>
          </div>
        )}
        <span className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded-full">
          {item.category}
        </span>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 truncate">{item.name}</h3>
        <p className="text-gray-500 text-sm mt-1 line-clamp-2 h-10">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between mt-3">
          <span className="text-primary font-bold text-xl">
            ¥{item.price.toFixed(2)}
          </span>
          
          {item.isAvailable && (
            <div className="flex items-center gap-2">
              {quantity > 0 && (
                <>
                  <button 
                    onClick={handleMinus}
                    className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-6 text-center font-bold">{quantity}</span>
                </>
              )}
              <button 
                onClick={handleAdd}
                className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MenuItem
