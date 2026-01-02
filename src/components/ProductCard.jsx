/**
 * ProductCard component for displaying a product in grid/card view
 * @param {Object} product - Product object to display
 * @param {Function} onEdit - Callback function when edit button is clicked
 * @param {Function} onDelete - Callback function when delete button is clicked
 */
function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-800 truncate flex-1">
            {product.name}
          </h3>
          <span className="ml-2 px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
            {product.category}
          </span>
        </div>

        <div className="mb-4">
          <p className="text-2xl font-bold text-gray-900">
            ${parseFloat(product.price).toFixed(2)}
          </p>
          {product.stock !== null && product.stock !== undefined && (
            <p className="text-sm text-gray-600 mt-1">
              Stock: <span className="font-medium">{product.stock}</span>
            </p>
          )}
        </div>

        {product.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {product.description}
          </p>
        )}

        <div className="flex gap-2 pt-4 border-t border-gray-100">
          <button
            onClick={() => onEdit(product)}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded transition-colors duration-200"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(product.id)}
            className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded transition-colors duration-200"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard


