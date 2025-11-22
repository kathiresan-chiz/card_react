import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import ProductList from './components/ProductList'
import CartModal from './components/CartModal'

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    // Fetch products from Fake Store API
    async function fetchProducts() {
      try {
        setLoading(true)
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        console.error('Failed to fetch products', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const addToCart = (product) => {
    const exists = cart.find((c) => c.id === product.id)
    if (exists) {
      // Show alert for duplicate
      window.alert('Item already added to the cart')
      return
    }

    setCart((prev) => [...prev, product])
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id))
  }

  const openCart = () => setIsModalOpen(true)
  const closeCart = () => setIsModalOpen(false)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={cart.length} openCart={openCart} />

      <main className="container mx-auto px-4 py-6 flex-1">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-gray-500">Loading products...</div>
          </div>
        ) : (
          <ProductList products={products} addToCart={addToCart} />
        )}
      </main>

     

      <CartModal
        isOpen={isModalOpen}
        onClose={closeCart}
        cartItems={cart}
        removeFromCart={removeFromCart}
      />
    </div>
  )
}