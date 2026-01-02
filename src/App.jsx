import { useState, useEffect } from 'react'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
import SearchBar from './components/SearchBar'
import Pagination from './components/Pagination'

// Dummy initial product data
const initialProducts = [
  {
    id: 1,
    name: 'Laptop Pro 15',
    price: 1299.99,
    category: 'Electronics',
    stock: 25,
    description: 'High-performance laptop with 16GB RAM and 512GB SSD'
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    price: 29.99,
    category: 'Accessories',
    stock: 150,
    description: 'Ergonomic wireless mouse with long battery life'
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    price: 89.99,
    category: 'Accessories',
    stock: 45,
    description: 'RGB backlit mechanical keyboard with cherry switches'
  },
  {
    id: 4,
    name: 'Monitor 27"',
    price: 349.99,
    category: 'Electronics',
    stock: 30,
    description: '4K UHD monitor with HDR support'
  },
  {
    id: 5,
    name: 'USB-C Hub',
    price: 49.99,
    category: 'Accessories',
    stock: 80,
    description: 'Multi-port USB-C hub with HDMI and SD card reader'
  },
  {
    id: 6,
    name: 'Webcam HD',
    price: 79.99,
    category: 'Electronics',
    stock: 60,
    description: '1080p HD webcam with auto-focus'
  },
  {
    id: 7,
    name: 'Desk Lamp',
    price: 39.99,
    category: 'Furniture',
    stock: 100,
    description: 'LED desk lamp with adjustable brightness'
  },
  {
    id: 8,
    name: 'Standing Desk',
    price: 599.99,
    category: 'Furniture',
    stock: 15,
    description: 'Electric standing desk with memory presets'
  }
]

function App() {
  const [products, setProducts] = useState(initialProducts)
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  // Filter products based on search query
  useEffect(() => {
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    setFilteredProducts(filtered)
    setCurrentPage(1) // Reset to first page when search changes
  }, [searchQuery, products])

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / pageSize)
  const startIndex = (currentPage - 1) * pageSize
  const endIndex = startIndex + pageSize
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

  // Handle add product
  const handleAddProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: Date.now(), // Simple ID generation
      price: parseFloat(productData.price),
      stock: productData.stock ? parseInt(productData.stock) : null
    }
    setProducts([...products, newProduct])
    setShowForm(false)
  }

  // Handle edit product
  const handleEditProduct = (productData) => {
    setProducts(products.map(p =>
      p.id === editingProduct.id
        ? {
            ...productData,
            id: editingProduct.id,
            price: parseFloat(productData.price),
            stock: productData.stock ? parseInt(productData.stock) : null
          }
        : p
    ))
    setEditingProduct(null)
    setShowForm(false)
  }

  // Handle delete product
  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id))
    }
  }

  // Open form for adding new product
  const openAddForm = () => {
    setEditingProduct(null)
    setShowForm(true)
  }

  // Open form for editing product
  const openEditForm = (product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  // Close form
  const closeForm = () => {
    setShowForm(false)
    setEditingProduct(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Product Management Dashboard
          </h1>
          <p className="text-gray-600">Manage your products efficiently</p>
        </header>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <SearchBar onSearch={setSearchQuery} />
            <button
              onClick={openAddForm}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              + Add Product
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div className="text-sm text-gray-600">
              Showing {paginatedProducts.length} of {filteredProducts.length} products
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Items per page:</label>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value))
                  setCurrentPage(1)
                }}
                className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No products found</p>
              <p className="text-gray-400 text-sm mt-2">
                {searchQuery ? 'Try adjusting your search query' : 'Add your first product to get started'}
              </p>
            </div>
          ) : (
            <>
              <ProductList
                products={paginatedProducts}
                onEdit={openEditForm}
                onDelete={handleDeleteProduct}
              />
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </>
          )}
        </div>
      </div>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
          onCancel={closeForm}
        />
      )}
    </div>
  )
}

export default App


