import React from 'react'

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white p-4 rounded shadow-sm flex flex-col">
      <div className="flex-1 flex items-center justify-center mb-4">
        <img src={product.image} alt={product.title} className="max-h-40 object-contain" />
      </div>

      <div className="mb-2">
        <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>
        <p className="text-lg font-semibold mt-2">₹{(product.price * 83).toFixed(2)}</p>
        <p className="text-xs text-gray-500 mt-1">{product.category}</p>
      </div>

      <div className="mt-4">
        <button
          onClick={() => addToCart(product)}
          className="w-full px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}