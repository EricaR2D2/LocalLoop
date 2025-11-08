import { useState } from 'react'
import ReferralModal from './ReferralModal'

function VisitLogger({ selectedBusiness, customers, onVisitLogged }) {
  const [loadingCustomerId, setLoadingCustomerId] = useState(null)
  const [error, setError] = useState('')
  const [generatedReferral, setGeneratedReferral] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const handleLogVisit = async (customer) => {
    setLoadingCustomerId(customer.id)
    setError('')

    try {
      const response = await fetch('/api/visits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          customer_email: customer.email,
          business_id: selectedBusiness.id,
          timestamp: new Date().toISOString()
        })
      })

      const data = await response.json()

      if (response.ok) {
        setGeneratedReferral(data.generated_referral)
        setShowModal(true)
        onVisitLogged()
      } else {
        setError(data.error || 'Failed to log visit')
      }
    } catch (err) {
      setError('Network error. Please try again.')
    } finally {
      setLoadingCustomerId(null)
    }
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setGeneratedReferral(null)
  }

  if (!selectedBusiness) {
    return null
  }

  return (
    <div className="bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Log Customer Visit</h2>
        <p className="mt-1 text-sm text-gray-500">
          Recent customers for {selectedBusiness.name}
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mx-6 mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
          {error}
        </div>
      )}

      {/* Customer List */}
      <div className="px-6 py-4">
        {customers.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">👥</div>
            <p className="text-sm text-gray-500">
              No customers yet. Add a customer first.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {customers.slice(0, 10).map((customer) => (
              <div
                key={customer.id}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {customer.name || 'No name'}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {customer.email}
                  </p>
                </div>
                <button
                  onClick={() => handleLogVisit(customer)}
                  disabled={loadingCustomerId === customer.id}
                  className="ml-4 inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loadingCustomerId === customer.id ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Logging...
                    </>
                  ) : (
                    'Log Visit Now'
                  )}
                </button>
              </div>
            ))}
          </div>
        )}

        {customers.length > 10 && (
          <p className="mt-3 text-xs text-gray-500 text-center">
            Showing 10 most recent customers
          </p>
        )}
      </div>

      {/* Referral Modal */}
      {showModal && generatedReferral && (
        <ReferralModal
          referral={generatedReferral}
          onClose={handleCloseModal}
        />
      )}
    </div>
  )
}

export default VisitLogger

