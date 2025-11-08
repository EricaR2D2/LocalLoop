import { useState, useEffect } from 'react'
import StatsOverview from './components/StatsOverview'
import BusinessList from './components/BusinessList'
import CustomerForm from './components/CustomerForm'
import VisitLogger from './components/VisitLogger'
import QuickVisitButton from './components/QuickVisitButton'
import ReferralFeed from './components/ReferralFeed'

function App() {
  const [businesses, setBusinesses] = useState([])
  const [customers, setCustomers] = useState([])
  const [referrals, setReferrals] = useState([])
  const [selectedBusiness, setSelectedBusiness] = useState(null)
  const [loading, setLoading] = useState(true)

  // Fetch businesses on mount
  useEffect(() => {
    fetchBusinesses()
    fetchCustomers()
    fetchReferrals()
  }, [])

  const fetchBusinesses = async () => {
    try {
      const response = await fetch('/api/businesses')
      const data = await response.json()
      setBusinesses(data)
    } catch (error) {
      console.error('Error fetching businesses:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCustomers = async () => {
    try {
      const response = await fetch('/api/customers')
      const data = await response.json()
      setCustomers(data)
    } catch (error) {
      console.error('Error fetching customers:', error)
    }
  }

  const fetchReferrals = async () => {
    try {
      const response = await fetch('/api/referrals')
      const data = await response.json()
      setReferrals(data)
    } catch (error) {
      console.error('Error fetching referrals:', error)
    }
  }

  const handleBusinessAdded = () => {
    fetchBusinesses()
  }

  const handleCustomerAdded = () => {
    fetchCustomers()
  }

  const handleVisitLogged = () => {
    fetchReferrals()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">LocalLoop</h1>
              <p className="mt-1 text-sm text-gray-500">
                Neighborhood Business Referral Network
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {businesses.length} Businesses
                </p>
                <p className="text-xs text-gray-500">
                  {customers.length} Customers
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="mb-8">
          <StatsOverview
            businesses={businesses}
            referrals={referrals}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Business List */}
          <div className="lg:col-span-2">
            <BusinessList
              businesses={businesses}
              selectedBusiness={selectedBusiness}
              onSelectBusiness={setSelectedBusiness}
              onBusinessAdded={handleBusinessAdded}
              loading={loading}
            />
          </div>

          {/* Right Column: Forms & Feed */}
          <div className="space-y-6">
            {/* Quick Demo Button */}
            <QuickVisitButton
              selectedBusiness={selectedBusiness}
              onCustomerAdded={handleCustomerAdded}
              onVisitLogged={handleVisitLogged}
            />

            {/* Customer Form */}
            <CustomerForm
              selectedBusiness={selectedBusiness}
              onCustomerAdded={handleCustomerAdded}
            />

            {/* Visit Logger */}
            <VisitLogger
              selectedBusiness={selectedBusiness}
              customers={customers}
              onVisitLogged={handleVisitLogged}
            />

            {/* Referral Feed */}
            <ReferralFeed
              referrals={referrals}
              onRefresh={fetchReferrals}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App

