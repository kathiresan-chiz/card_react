import React from 'react'

export default function Navbar({ cartCount, openCart }) {
  return (
    <nav className="bg-white border-b">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* <div className="text-2xl font-semibold">ShopExample</div> */}
          <div className="text-md text-green-500">AMAZEEEE</div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={openCart}
            className="relative inline-flex items-center gap-2 border px-3 py-2 rounded hover:bg-gray-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M16 11V3H4v8H2v2h2a3 3 0 106 0h2a3 3 0 106 0h2v-2h-2zM6 15a1 1 0 110-2 1 1 0 010 2zm8 0a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
            <span>Cart</span>
            <span className="ml-1 inline-flex items-center justify-center px-2 py-1 text-xs font-medium leading-none text-white bg-blue-600 rounded-full">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </nav>
  )
}