import { useState, useEffect } from 'react'

function ReferralFeed({ referrals, onRefresh }) {
  const [expandedReferral, setExpandedReferral] = useState(null)

  // Auto-refresh every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (onRefresh) {
        onRefresh()
      }
    }, 10000) // 10 seconds

    return () => clearInterval(interval)
  }, [onRefresh])

  const formatTimestamp = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`

    return date.toLocaleDateString()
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

  const toggleExpand = (referralId) => {
    setExpandedReferral(expandedReferral === referralId ? null : referralId)
  }

  // Get last 10 referrals
  const recentReferrals = referrals.slice(0, 10)

  return (
    <div className="bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Referral Timeline</h2>
          <p className="mt-1 text-sm text-gray-500">
            Last 10 referrals • Auto-refreshes every 10s
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-500">Live</span>
        </div>
      </div>

      {/* Timeline */}
      <div className="px-6 py-4">
        {recentReferrals.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-5xl mb-3">📧</div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">No referrals yet</h3>
            <p className="text-xs text-gray-500">
              Log a customer visit to generate your first referral
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentReferrals.map((referral, index) => (
              <div key={referral.id} className="relative">
                {/* Timeline Line */}
                {index < recentReferrals.length - 1 && (
                  <div className="absolute left-4 top-10 bottom-0 w-0.5 bg-gray-200"></div>
                )}

                {/* Timeline Item */}
                <div className="flex items-start space-x-3">
                  {/* Timeline Dot */}
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center relative z-10">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors">
                    {/* Timestamp */}
                    <p className="text-xs text-gray-500 mb-1">
                      {formatTimestamp(referral.created_at)}
                    </p>

                    {/* Referral Description */}
                    <div
                      className="cursor-pointer"
                      onClick={() => toggleExpand(referral.id)}
                    >
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">{referral.customer_name || referral.customer_email}</span>
                        {' '}visited{' '}
                        <span className="inline-flex items-center">
                          <span className="mr-1">{getCategoryIcon(referral.from_business_category)}</span>
                          <span className="font-semibold">{referral.from_business_name}</span>
                        </span>
                        {' '}→ referred to{' '}
                        <span className="inline-flex items-center">
                          <span className="mr-1">{getCategoryIcon(referral.to_business_category)}</span>
                          <span className="font-semibold">{referral.to_business_name}</span>
                        </span>
                      </p>

                      {/* Expand Indicator */}
                      <button className="mt-1 text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center">
                        {expandedReferral === referral.id ? '▼ Hide email' : '▶ View email'}
                      </button>
                    </div>

                    {/* Collapsible Email Preview */}
                    {expandedReferral === referral.id && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <div className="mb-2">
                            <span className="text-xs font-medium text-gray-500">Subject:</span>
                            <p className="text-sm font-medium text-gray-900 mt-1">
                              {referral.email_subject}
                            </p>
                          </div>
                          <div>
                            <span className="text-xs font-medium text-gray-500">Email:</span>
                            <div className="text-sm text-gray-700 mt-1 whitespace-pre-wrap max-h-40 overflow-y-auto">
                              {referral.email_body}
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-2 flex items-center space-x-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              navigator.clipboard.writeText(referral.email_body)
                            }}
                            className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                          >
                            📋 Copy
                          </button>
                          <a
                            href={`mailto:${referral.customer_email}?subject=${encodeURIComponent(referral.email_subject)}&body=${encodeURIComponent(referral.email_body)}`}
                            className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                            onClick={(e) => e.stopPropagation()}
                          >
                            📧 Send
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Show More */}
        {referrals.length > 10 && (
          <div className="mt-4 pt-4 border-t border-gray-200 text-center">
            <p className="text-xs text-gray-500">
              Showing 10 of {referrals.length} total referrals
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ReferralFeed

