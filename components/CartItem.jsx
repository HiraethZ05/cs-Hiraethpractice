import React from 'react'
import { Plus, Minus, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex gap-4">
      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
        <img 
          src={item.imageUrl || '/placeholder-food.jpg'} 
          alt={item.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/100x100?text=' + encodeURIComponent(item.name)
          }}
        />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <h3 className="font-bold text-gray-800 truncate">{item.name}</h3>
          <button 
            onClick={() => removeFromCart(item.id)}
            className="text-gray-400 hover:text-red-500 transition-colors p-1"
          >
            <Trash2 size={18} />
          </button>
        </div>
        
        <p className="text-primary font-bold mt-1">
          ¥{item.price.toFixed(2)}
        </p>
        
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
            >
              <Minus size={14} />
            </button>
            <span className="w-8 text-center font-bold">{item.quantity}</span>
            <button 
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>
          
          <span className="text-gray-700 font-bold">
            小计: ¥{(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  )
}

export default CartItem
