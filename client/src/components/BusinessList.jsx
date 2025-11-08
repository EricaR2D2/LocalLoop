import { useState } from 'react'
import BusinessForm from './BusinessForm'

function BusinessList({ businesses, selectedBusiness, onSelectBusiness, onBusinessAdded, loading }) {
  const [showModal, setShowModal] = useState(false)

  const getCategoryColor = (category) => {
    const colors = {
      coffee: 'bg-amber-100 text-amber-800',
      lunch: 'bg-green-100 text-green-800',
      dinner: 'bg-purple-100 text-purple-800',
      grocery: 'bg-blue-100 text-blue-800',
      services: 'bg-pink-100 text-pink-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  const getCategoryIcon = (category) => {
    const icons = {
      coffee: '☕',
      lunch: '🥪',
      dinner: '🍽️',
      grocery: '🛒',
      services: '📚'
    }
    return icons[category] || '🏪'
  }

  const handleBusinessAdded = () => {
    setShowModal(false)
    onBusinessAdded()
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Business Network</h2>
          <p className="mt-1 text-sm text-gray-500">
            Select a business to add customers and log visits
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          <span className="mr-2">+</span>
          Register New Business
        </button>
      </div>

      {/* Business Cards Grid */}
      <div className="p-6">
        {businesses.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🏪</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No businesses yet</h3>
            <p className="text-sm text-gray-500 mb-4">
              Get started by registering your first business
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Register Business
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {businesses.map((business) => (
              <div
                key={business.id}
                onClick={() => onSelectBusiness(business)}
                className={`
                  relative p-5 rounded-lg border-2 cursor-pointer transition-all
                  ${selectedBusiness?.id === business.id
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                  }
                `}
              >
                {/* Selected Indicator */}
                {selectedBusiness?.id === business.id && (
                  <div className="absolute top-3 right-3">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Business Info */}
                <div className="flex items-start space-x-3">
                  <div className="text-3xl">{getCategoryIcon(business.category)}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {business.name}
                    </h3>
                    <div className="mt-1 flex items-center space-x-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(business.category)}`}>
                        {business.category}
                      </span>
                    </div>
                    {business.description && (
                      <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                        {business.description}
                      </p>
                    )}
                    {business.special_offer && (
                      <div className="mt-2 flex items-center text-xs text-green-700 bg-green-50 px-2 py-1 rounded">
                        <span className="mr-1">🎁</span>
                        {business.special_offer}
                      </div>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Email:</span>
                    <span className="text-gray-900 font-medium truncate ml-2">
                      {business.email}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Business Form Modal */}
      {showModal && (
        <BusinessForm
          onClose={() => setShowModal(false)}
          onBusinessAdded={handleBusinessAdded}
        />
      )}
    </div>
  )
}

export default BusinessList

