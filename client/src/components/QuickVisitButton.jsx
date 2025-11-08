import { useState } from 'react'
import ReferralModal from './ReferralModal'

function QuickVisitButton({ selectedBusiness, onCustomerAdded, onVisitLogged }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [generatedReferral, setGeneratedReferral] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const generateRandomCustomer = () => {
    const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery', 'Quinn', 'Sage', 'Dakota']
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez']
    
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
    const timestamp = Date.now()
    
    return {
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${timestamp}@demo.local`
    }
  }

  const handleQuickVisit = async () => {
    if (!selectedBusiness) {
      setError('Please select a business first')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Step 1: Create dummy customer
      const dummyCustomer = generateRandomCustomer()
      
      const customerResponse = await fetch('/api/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dummyCustomer)
      })

      if (!customerResponse.ok) {
        const customerData = await customerResponse.json()
        setError(customerData.error || 'Failed to create customer')
        setLoading(false)
        return
      }

      onCustomerAdded()

      // Step 2: Log visit for the dummy customer
      const visitResponse = await fetch('/api/visits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          customer_email: dummyCustomer.email,
          business_id: selectedBusiness.id,
          timestamp: new Date().toISOString()
        })
      })

      const visitData = await visitResponse.json()

      if (visitResponse.ok) {
        setGeneratedReferral(visitData.generated_referral)
        setShowModal(true)
        onVisitLogged()
      } else {
        setError(visitData.error || 'Failed to log visit')
      }
    } catch (err) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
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
    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg shadow-sm border-2 border-purple-200">
      {/* Header */}
      <div className="px-6 py-4 border-b border-purple-200">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <div className="ml-4">
            <h2 className="text-lg font-semibold text-gray-900">Quick Demo</h2>
            <p className="text-sm text-gray-600">
              Perfect for live demonstrations
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-4">
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
            {error}
          </div>
        )}

        <p className="text-sm text-gray-700 mb-4">
          Instantly create a dummy customer and log a visit to <span className="font-semibold">{selectedBusiness.name}</span> in one click.
        </p>

        <button
          onClick={handleQuickVisit}
          disabled={loading}
          className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg transition-all"
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Creating Visit...
            </>
          ) : (
            <>
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Simulate Customer Visit
            </>
          )}
        </button>

        <div className="mt-3 bg-purple-100 border border-purple-200 rounded-lg p-3">
          <p className="text-xs text-purple-900">
            <span className="font-semibold">💡 Demo Mode:</span> This creates a random customer and logs a visit automatically. Perfect for showcasing the referral engine!
          </p>
        </div>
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

export default QuickVisitButton

