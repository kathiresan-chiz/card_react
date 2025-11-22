import React from 'react'

export default function CartModal({ isOpen, onClose, cartItems, removeFromCart }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative bg-white w-full max-w-3xl mx-4 rounded shadow-lg overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">Your Cart ({cartItems.length})</h3>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="px-3 py-1 rounded hover:bg-gray-100">Close</button>
          </div>
        </div>

        <div className="p-4 max-h-80 overflow-y-auto">
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-500">Your cart is empty</div>
          ) : (
            <ul className="space-y-4">
              {cartItems.map((item) => (
                <li key={item.id} className="flex items-center gap-4 bg-gray-50 p-3 rounded">
                  <img src={item.image} alt={item.title} className="h-16 w-16 object-contain" />

                  <div className="flex-1">
                    <div className="font-medium text-sm line-clamp-2">{item.title}</div>
                    <div className="text-sm text-gray-600 mt-1">₹{(item.price * 83).toFixed(2)}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="px-3 py-1 border rounded hover:bg-red-50 text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="p-4 border-t text-right">
          <button onClick={onClose} className="px-4 py-2 rounded bg-blue-600 text-white">Continue Shopping</button>
        </div>
      </div>
    </div>
  )
}