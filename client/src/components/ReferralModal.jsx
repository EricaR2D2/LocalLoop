function ReferralModal({ referral, onClose }) {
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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(referral.email_body)
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
      <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-200 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                ✅ Referral Generated!
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Visit logged successfully
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-4">
          {/* Referral Flow */}
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-xs font-medium text-blue-900 mb-2">REFERRAL FLOW</p>
            <div className="flex items-center justify-center space-x-3">
              <div className="text-center">
                <div className="text-2xl mb-1">
                  {getCategoryIcon(referral.from_business.category)}
                </div>
                <p className="text-sm font-medium text-gray-900">
                  {referral.from_business.name}
                </p>
                <p className="text-xs text-gray-500">
                  {referral.from_business.category}
                </p>
              </div>
              
              <div className="flex-shrink-0">
                <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
              
              <div className="text-center">
                <div className="text-2xl mb-1">
                  {getCategoryIcon(referral.to_business.category)}
                </div>
                <p className="text-sm font-medium text-gray-900">
                  {referral.to_business.name}
                </p>
                <p className="text-xs text-gray-500">
                  {referral.to_business.category}
                </p>
              </div>
            </div>
          </div>

          {/* Business Details */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Referring Business */}
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs font-medium text-gray-500 mb-2">REFERRING BUSINESS</p>
              <p className="text-sm font-semibold text-gray-900 mb-1">
                {referral.from_business.name}
              </p>
              {referral.from_business.description && (
                <p className="text-xs text-gray-600 mb-2">
                  {referral.from_business.description}
                </p>
              )}
              {referral.from_business.special_offer && (
                <div className="text-xs text-green-700 bg-green-50 px-2 py-1 rounded">
                  🎁 {referral.from_business.special_offer}
                </div>
              )}
            </div>

            {/* Referred Business */}
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs font-medium text-gray-500 mb-2">RECOMMENDED BUSINESS</p>
              <p className="text-sm font-semibold text-gray-900 mb-1">
                {referral.to_business.name}
              </p>
              {referral.to_business.description && (
                <p className="text-xs text-gray-600 mb-2">
                  {referral.to_business.description}
                </p>
              )}
              {referral.to_business.special_offer && (
                <div className="text-xs text-green-700 bg-green-50 px-2 py-1 rounded">
                  🎁 {referral.to_business.special_offer}
                </div>
              )}
            </div>
          </div>

          {/* Email Preview */}
          <div className="mb-6">
            <p className="text-xs font-medium text-gray-500 mb-2">EMAIL SUBJECT</p>
            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <p className="text-sm font-medium text-gray-900">
                {referral.email_subject}
              </p>
            </div>

            <p className="text-xs font-medium text-gray-500 mb-2">EMAIL BODY</p>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-700 whitespace-pre-wrap">
                {referral.email_body}
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-xs font-medium text-yellow-900 mb-1">SENT TO</p>
            <p className="text-sm text-yellow-800">
              {referral.customer_name || 'Customer'} ({referral.customer_email})
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-gray-50 px-6 py-4 border-t border-gray-200 rounded-b-lg flex items-center justify-between">
          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Copy Email
          </button>

          <div className="flex items-center space-x-3">
            <a
              href={`mailto:${referral.customer_email}?subject=${encodeURIComponent(referral.email_subject)}&body=${encodeURIComponent(referral.email_body)}`}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send Email
            </a>
            <button
              onClick={onClose}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReferralModal

