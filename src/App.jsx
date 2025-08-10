import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation, useParams } from 'react-router-dom'
import { CartProvider, useCart } from './context/CartContext'
import { products, categories, subCategories } from './data/products'

// Cart Sidebar Component
const CartSidebar = ({ isOpen, onClose }) => {
  const { items, getCartTotal, updateQuantity, removeFromCart } = useCart()

  if (!isOpen) return null

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      width: '400px',
      height: '100vh',
      background: 'white',
      boxShadow: '-4px 0 20px rgba(0,0,0,0.1)',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ padding: '1rem', borderBottom: '1px solid #cccccc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>🛒 Shopping Cart</h2>
        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '1rem' }}>
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛒</div>
            <p>Your cart is empty</p>
          </div>
        ) : (
          items.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', padding: '1rem', border: '1px solid #cccccc', borderRadius: '8px' }}>
              <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>{item.name}</h4>
                <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.5rem' }}>${item.price}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    style={{ width: '24px', height: '24px', border: '1px solid #ccc', background: 'white', cursor: 'pointer' }}
                  >-</button>
                  <span style={{ minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    style={{ width: '24px', height: '24px', border: '1px solid #ccc', background: 'white', cursor: 'pointer' }}
                  >+</button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{ marginLeft: 'auto', background: '#ef4444', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer' }}
                  >Remove</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {items.length > 0 && (
        <div style={{ padding: '1rem', borderTop: '1px solid #cccccc' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
            <span>Total: ₹{getCartTotal().toFixed(2)}</span>
          </div>
          <Link to="/checkout" style={{ textDecoration: 'none' }}>
            <button style={{
              width: '100%',
              background: '#000000',
              color: 'white',
              border: '1px solid #333333',
              padding: '1rem',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              Checkout 🎉
            </button>
          </Link>
        </div>
      )}
    </div>
  )
}

// Simple Header Component
const Header = ({ onCartClick }) => {
  const { getCartItemCount } = useCart()
  const cartCount = getCartItemCount()

  return (
    <header style={{
      background: '#000000',
      color: 'white',
      padding: '1rem 0',
      boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
      borderBottom: '2px solid #333333'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
            🍼 Kids Paradise Store 🧸
          </h1>
        </Link>
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/" style={{ color: '#cccccc', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Home</Link>
          <Link to="/products" style={{ color: '#cccccc', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>All Products</Link>
          <button
            onClick={onCartClick}
            style={{
              background: '#333333',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              border: '1px solid #666666',
              color: 'white',
              cursor: 'pointer',
              fontWeight: '500',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#555555'}
            onMouseLeave={(e) => e.target.style.background = '#333333'}
          >
            🛒 Cart ({cartCount})
          </button>
        </nav>
      </div>
    </header>
  )
}

// Simple Product Card Component
const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const [isHovered, setIsHovered] = useState(false)

  const handleAddToCart = (e) => {
    e.stopPropagation()
    addToCart(product, 1)
    alert(`Added ${product.name} to cart! 🛒`)
  }

  const getOccasionEmoji = (occasion) => {
    const emojiMap = {
      'Party': '🎉',
      'Formal': '🎩',
      'Casual': '🌞',
      'Play': '🎭',
      'School': '📚',
      'Traditional': '🏮'
    }
    return emojiMap[occasion] || '👗'
  }

  return (
    <div
      style={{
        background: 'white',
        borderRadius: '12px',
        boxShadow: isHovered ? '0 8px 25px rgba(0,0,0,0.15)' : '0 4px 6px rgba(0,0,0,0.1)',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        transform: isHovered ? 'translateY(-5px)' : 'translateY(0)'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ position: 'relative' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'rgba(255,255,255,0.9)',
          padding: '0.25rem 0.5rem',
          borderRadius: '15px',
          fontSize: '0.8rem',
          fontWeight: 'bold'
        }}>
          {product.category === 'foods' && '🍼'}
          {product.category === 'dresses' && (
            product.gender === 'girls' ? '👸' :
            product.gender === 'boys' ? '🤴' :
            product.gender === 'unisex' ? '👶' : '👗'
          )}
          {product.category === 'essentials' && '🧴'}
          {product.category === 'toys' && '🧸'}
        </div>
        {product.originalPrice && (
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            background: '#000000',
            color: 'white',
            padding: '0.25rem 0.5rem',
            borderRadius: '15px',
            fontSize: '0.8rem',
            fontWeight: 'bold'
          }}>
            SALE
          </div>
        )}
      </div>
      <div style={{ padding: '1rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem', color: '#333' }}>
          {product.name}
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.9rem' }}>
            {product.category === 'foods' && '🍼'}
            {product.category === 'dresses' && getOccasionEmoji(product.occasion)}
            {product.category === 'essentials' && '🧴'}
            {product.category === 'toys' && '🧸'}
          </span>
          <span style={{ color: '#666', fontSize: '0.9rem' }}>
            {product.type || product.occasion} • {product.ageGroup}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#333' }}>
              ₹.{product.price}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: '0.9rem', color: '#999', textDecoration: 'line-through', marginLeft: '0.5rem' }}>
                ₹{product.originalPrice}
              </span>
            )}
          </div>
          <span style={{ fontSize: '0.8rem', color: '#666' }}>
            ⭐ {product.rating} ({product.reviews})
          </span>
        </div>
        <button
          onClick={handleAddToCart}
          style={{
            width: '100%',
            background: '#000000',
            color: 'white',
            border: '1px solid #333333',
            padding: '0.75rem',
            borderRadius: '8px',
            fontSize: '0.9rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#333333'
          }}
          onMouseLeave={(e) => {
            e.target.style.background = '#000000'
          }}
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  )
}

// Home Page Component
const HomePage = () => (
  <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #ffffff)' }}>
    {/* Hero Section */}
    <section style={{
      background: 'linear-gradient(135deg, #000000, #333333, #666666)',
      color: 'white',
      padding: '4rem 1rem',
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          🍼 Kids Paradise Store 🧸
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
          Everything Your Little Ones Need - Foods, Dresses, Essentials & Toys!
        </p>
        <Link to="/products" style={{ textDecoration: 'none' }}>
          <button style={{
            background: 'white',
            color: '#000000',
            padding: '1rem 2rem',
            borderRadius: '50px',
            border: '2px solid #cccccc',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)'
            e.target.style.background = '#f8f9fa'
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)'
            e.target.style.background = 'white'
          }}
          >
            🛍️ Shop All Products
          </button>
        </Link>
      </div>
    </section>

    {/* Categories Section */}
    <section style={{ padding: '3rem 1rem', background: '#ffffff' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '3rem', color: '#000000' }}>
          🛒 Shop by Category
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '4rem'
        }}>
          {categories.map(category => (
            <Link key={category.id} to={`/category/₹{category.slug}`} style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'white',
                border: '2px solid #e9ecef',
                borderRadius: '12px',
                padding: '2rem',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-5px)'
                e.target.style.boxShadow = '0 8px 16px rgba(0,0,0,0.15)'
                e.target.style.borderColor = '#000000'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)'
                e.target.style.borderColor = '#e9ecef'
              }}
              >
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{category.icon}</div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#000000', marginBottom: '0.5rem' }}>
                  {category.name}
                </h3>
                <p style={{ color: '#666666', fontSize: '0.9rem' }}>
                  {category.slug === 'foods' && 'Nutritious foods for healthy growth'}
                  {category.slug === 'dresses' && 'Beautiful outfits for boys & girls'}
                  {category.slug === 'essentials' && 'Daily care & feeding essentials'}
                  {category.slug === 'toys' && 'Fun & educational toys for play'}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Featured Products */}
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '2rem', color: '#000000' }}>
          ⭐ Featured Products
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {products.slice(0, 8).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  </div>
)

// Category Page Component
const CategoryPage = () => {
  const { category } = useParams()
  const [selectedSubCategory, setSelectedSubCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const categoryData = categories.find(cat => cat.slug === category)

  if (!categoryData) {
    return (
      <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #ffffff)', padding: '2rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: '1px solid #e9ecef' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>❌</div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#000000' }}>Category not found</h2>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <button style={{
              background: '#000000',
              color: 'white',
              border: '1px solid #333333',
              padding: '1rem 2rem',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              🏠 Return to Home
            </button>
          </Link>
        </div>
      </div>
    )
  }

  let filteredProducts = products.filter(product => product.category === category)

  // For dresses category, add subcategory filtering
  if (category === 'dresses' && selectedSubCategory !== 'all') {
    filteredProducts = filteredProducts.filter(product => product.gender === selectedSubCategory)
  }

  // Apply search filter
  filteredProducts = filteredProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (product.type && product.type.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         (product.ageGroup && product.ageGroup.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesSearch
  })

  return (
    <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #ffffff)', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '2rem', color: '#000000' }}>
          {categoryData.icon} {categoryData.name}
        </h1>

        {/* Search */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <input
            type="text"
            placeholder={`Search ${categoryData.name.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '25px',
              border: '2px solid #cccccc',
              fontSize: '1rem',
              width: '100%',
              maxWidth: '400px',
              outline: 'none',
              background: 'white'
            }}
          />
        </div>

        {/* Subcategory filters for dresses */}
        {category === 'dresses' && (
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { key: 'all', label: '👗 All Clothes', count: products.filter(p => p.category === 'dresses').length },
              { key: 'girls', label: '👸 Girls', count: products.filter(p => p.category === 'dresses' && p.gender === 'girls').length },
              { key: 'boys', label: '🤴 Boys', count: products.filter(p => p.category === 'dresses' && p.gender === 'boys').length },
              { key: 'unisex', label: '👶 Unisex', count: products.filter(p => p.category === 'dresses' && p.gender === 'unisex').length }
            ].map(subCat => (
              <button
                key={subCat.key}
                onClick={() => setSelectedSubCategory(subCat.key)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  border: selectedSubCategory === subCat.key ? '2px solid #000000' : '2px solid #cccccc',
                  background: selectedSubCategory === subCat.key ? '#000000' : 'white',
                  color: selectedSubCategory === subCat.key ? 'white' : '#333333',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  transition: 'all 0.2s'
                }}
              >
                {subCat.label} ({subCat.count})
              </button>
            ))}
          </div>
        )}

        <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#666' }}>
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}

// Products Page Component
const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (product.type && product.type.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         (product.ageGroup && product.ageGroup.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #ffffff)', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '2rem', color: '#000000' }}>
          🛍️ All Products for Kids
        </h1>

        {/* Search and Filter */}
        <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search for dresses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '25px',
              border: '2px solid #cccccc',
              fontSize: '1rem',
              width: '100%',
              maxWidth: '400px',
              outline: 'none',
              background: 'white'
            }}
          />

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {[
              { key: 'all', label: '🌟 All Products', count: products.length },
              { key: 'foods', label: '🍼 Foods', count: products.filter(p => p.category === 'foods').length },
              { key: 'dresses', label: '👗 Dresses', count: products.filter(p => p.category === 'dresses').length },
              { key: 'essentials', label: '🧴 Essentials', count: products.filter(p => p.category === 'essentials').length },
              { key: 'toys', label: '🧸 Toys', count: products.filter(p => p.category === 'toys').length }
            ].map(category => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  border: selectedCategory === category.key ? '2px solid #000000' : '2px solid #cccccc',
                  background: selectedCategory === category.key ? '#000000' : 'white',
                  color: selectedCategory === category.key ? 'white' : '#333333',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  transition: 'all 0.2s'
                }}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>

        <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#666' }}>
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>😔</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No dresses found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}

// Checkout Page Component
const CheckoutPage = () => {
  const { items, getCartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState('shipping')
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [formData, setFormData] = useState({
    // Shipping Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    // Payment Information
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handlePlaceOrder = () => {
    // Simulate order processing
    setOrderPlaced(true)
    setTimeout(() => {
      clearCart()
      navigate('/order-confirmation', {
        state: {
          orderNumber: Math.random().toString(36).substr(2, 9).toUpperCase(),
          total: getCartTotal(),
          items: items
        }
      })
    }, 2000)
  }

  if (items.length === 0 && !orderPlaced) {
    return (
      <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #ffffff)', padding: '2rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: '1px solid #e9ecef' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#000000' }}>Your cart is empty</h2>
          <p style={{ color: '#666666', marginBottom: '2rem' }}>Add some beautiful dresses to your cart first!</p>
          <Link to="/products" style={{ textDecoration: 'none' }}>
            <button style={{
              background: '#000000',
              color: 'white',
              border: '1px solid #333333',
              padding: '1rem 2rem',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              🛍️ Continue Shopping
            </button>
          </Link>
        </div>
      </div>
    )
  }

  if (orderPlaced) {
    return (
      <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #ffffff)', padding: '2rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: '1px solid #e9ecef', maxWidth: '500px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#000000' }}>Processing Your Order...</h2>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              border: '4px solid #e9ecef',
              borderTop: '4px solid #000000',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
          </div>
          <p style={{ color: '#666666' }}>Please wait while we process your payment and prepare your order...</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #ffffff)', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '2rem', color: '#000000' }}>
          🛒 Checkout
        </h1>

        {/* Progress Steps */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: currentStep === 'shipping' ? '#000000' : '#e9ecef',
              color: currentStep === 'shipping' ? 'white' : '#666666',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              border: currentStep === 'shipping' ? '2px solid #000000' : '2px solid #cccccc'
            }}>1</div>
            <span style={{ fontWeight: currentStep === 'shipping' ? 'bold' : 'normal', color: currentStep === 'shipping' ? '#000000' : '#666666' }}>
              Shipping
            </span>
            <div style={{ width: '50px', height: '2px', background: '#cccccc' }}></div>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: currentStep === 'payment' ? '#000000' : '#e9ecef',
              color: currentStep === 'payment' ? 'white' : '#666666',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              border: currentStep === 'payment' ? '2px solid #000000' : '2px solid #cccccc'
            }}>2</div>
            <span style={{ fontWeight: currentStep === 'payment' ? 'bold' : 'normal', color: currentStep === 'payment' ? '#000000' : '#666666' }}>
              Payment
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '2rem' }}>
          {/* Form Section */}
          <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            {currentStep === 'shipping' && (
              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#333' }}>
                  📦 Shipping Information
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    style={{ padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem' }}
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    style={{ padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem' }}
                    required
                  />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', marginBottom: '1rem' }}
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', marginBottom: '1rem' }}
                  required
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Street Address"
                  value={formData.address}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', marginBottom: '1rem' }}
                  required
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                    style={{ padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem' }}
                    required
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleInputChange}
                    style={{ padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem' }}
                    required
                  />
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="ZIP Code"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    style={{ padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem' }}
                    required
                  />
                </div>
                <button
                  onClick={() => setCurrentStep('payment')}
                  style={{
                    width: '100%',
                    background: '#000000',
                    color: 'white',
                    border: '1px solid #333333',
                    padding: '1rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  Continue to Payment 💳
                </button>
              </div>
            )}

            {currentStep === 'payment' && (
              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#333' }}>
                  💳 Payment Information
                </h3>
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Card Number (1234 5678 9012 3456)"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', marginBottom: '1rem' }}
                  required
                />
                <input
                  type="text"
                  name="cardName"
                  placeholder="Cardholder Name"
                  value={formData.cardName}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', marginBottom: '1rem' }}
                  required
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                  <input
                    type="text"
                    name="expiryDate"
                    placeholder="MM/YY"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    style={{ padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem' }}
                    required
                  />
                  <input
                    type="text"
                    name="cvv"
                    placeholder="CVV"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    style={{ padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem' }}
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={() => setCurrentStep('shipping')}
                    style={{
                      flex: 1,
                      background: '#e9ecef',
                      color: '#000000',
                      border: '1px solid #cccccc',
                      padding: '1rem',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    ← Back to Shipping
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    style={{
                      flex: 2,
                      background: '#000000',
                      color: 'white',
                      border: '1px solid #333333',
                      padding: '1rem',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    Place Order 🎉
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', height: 'fit-content' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#333' }}>
              📋 Order Summary
            </h3>

            <div style={{ marginBottom: '1.5rem' }}>
              {items.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #f3f4f6' }}>
                  <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.25rem' }}>{item.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.25rem' }}>
                      {item.gender === 'girls' ? '👸' : '🤴'} {item.ageGroup}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.8rem', color: '#666' }}>Qty: {item.quantity}</span>
                      <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '2px solid #f3f4f6', paddingTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Subtotal:</span>
                <span>₹{getCartTotal().toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Shipping:</span>
                <span style={{ color: '#000000', fontWeight: 'bold' }}>FREE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Tax:</span>
                <span>₹{(getCartTotal() * 0.08).toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold', paddingTop: '0.5rem', borderTop: '1px solid #e5e7eb' }}>
                <span>Total:</span>
                <span>₹{(getCartTotal() * 1.08).toFixed(2)}</span>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem' }}>🛡️</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#000000' }}>Secure Checkout</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#666666', margin: 0 }}>
                Your payment information is encrypted and secure. We never store your card details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Order Confirmation Page Component
const OrderConfirmationPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const orderData = location.state

  if (!orderData) {
    return (
      <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #ffffff)', padding: '2rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: '1px solid #e9ecef' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>❌</div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#000000' }}>Order not found</h2>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <button style={{
              background: '#000000',
              color: 'white',
              border: '1px solid #333333',
              padding: '1rem 2rem',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              Return to Home
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #ffffff)', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: '1px solid #e9ecef', marginBottom: '2rem' }}>
          <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🎉</div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#000000' }}>
            Order Placed Successfully!
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#666666', marginBottom: '2rem' }}>
            Thank you for your purchase! Your little dreamer will love their new dresses.
          </p>

          <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #e9ecef' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#000000', marginBottom: '0.5rem' }}>
              Order Number: #{orderData.orderNumber}
            </h3>
            <p style={{ color: '#666666', margin: 0 }}>
              You will receive an email confirmation shortly with tracking information.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/products" style={{ textDecoration: 'none' }}>
              <button style={{
                background: '#000000',
                color: 'white',
                border: '1px solid #333333',
                padding: '1rem 2rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}>
                🛍️ Continue Shopping
              </button>
            </Link>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <button style={{
                background: '#e9ecef',
                color: '#000000',
                border: '1px solid #cccccc',
                padding: '1rem 2rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}>
                🏠 Return to Home
              </button>
            </Link>
          </div>
        </div>

        {/* Order Details */}
        <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#333' }}>
            📦 Order Details
          </h3>

          {orderData.items.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #f3f4f6' }}>
              <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>{item.name}</h4>
                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.5rem' }}>
                  {item.gender === 'girls' ? '👸' : '🤴'} {item.ageGroup} • {item.occasion}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', color: '#666' }}>Quantity: {item.quantity}</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}

          <div style={{ borderTop: '2px solid #f3f4f6', paddingTop: '1rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
              <span>Total Paid:</span>
              <span style={{ color: '#000000' }}>₹{(orderData.total * 1.08).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Footer Component
const Footer = () => (
  <footer style={{
    background: '#000000',
    color: 'white',
    padding: '2rem 1rem',
    textAlign: 'center',
    borderTop: '2px solid #333333'
  }}>
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
        🍼 Kids Paradise Store 🧸
      </h3>
      <p style={{ opacity: 0.9, marginBottom: '1rem', color: '#cccccc' }}>
        Everything your little ones need - Foods, Dresses, Essentials & Toys
      </p>
      <p style={{ opacity: 0.8, fontSize: '0.9rem', color: '#999999' }}>
        &copy; 2025 Kids Paradise Store. Made with ❤️ for kids everywhere.
      </p>
    </div>
  </footer>
)

// Main App Component
function App() {
  return (
    <CartProvider>
      <Router>
        <AppContent />
      </Router>
    </CartProvider>
  )
}

function AppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header onCartClick={() => setIsCartOpen(true)} />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/category/:category" element={<CategoryPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
          <Route path="*" element={
            <div style={{ minHeight: '80vh', background: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #ffffff)', padding: '2rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center', background: 'white', padding: '3rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', border: '1px solid #e9ecef' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#000000' }}>Page Not Found</h2>
                <p style={{ color: '#666666', marginBottom: '2rem' }}>The page you're looking for doesn't exist.</p>
                <Link to="/" style={{ textDecoration: 'none' }}>
                  <button style={{
                    background: '#000000',
                    color: 'white',
                    border: '1px solid #333333',
                    padding: '1rem 2rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}>
                    🏠 Return to Home
                  </button>
                </Link>
              </div>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      {isCartOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.5)',
            zIndex: 999
          }}
          onClick={() => setIsCartOpen(false)}
        />
      )}
    </div>
  )
}

export default App
