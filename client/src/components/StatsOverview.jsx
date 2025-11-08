import { useState, useEffect } from 'react'

function StatsOverview({ businesses, referrals }) {
  const [conversionRate, setConversionRate] = useState(0)

  // Generate random conversion rate between 12-18% on mount
  useEffect(() => {
    const rate = Math.floor(Math.random() * 7) + 12 // 12-18
    setConversionRate(rate)
  }, [])

  // Calculate today's referrals
  const getTodayReferrals = () => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    return referrals.filter(referral => {
      const referralDate = new Date(referral.created_at)
      referralDate.setHours(0, 0, 0, 0)
      return referralDate.getTime() === today.getTime()
    }).length
  }

  // Find top performing business pair
  const getTopBusinessPair = () => {
    if (referrals.length === 0) {
      return { from: 'N/A', to: 'N/A', count: 0 }
    }

    // Count referrals by business pair
    const pairCounts = {}
    
    referrals.forEach(referral => {
      const key = `${referral.from_business_name}→${referral.to_business_name}`
      pairCounts[key] = (pairCounts[key] || 0) + 1
    })

    // Find the pair with most referrals
    let topPair = { from: 'N/A', to: 'N/A', count: 0 }
    let maxCount = 0

    Object.entries(pairCounts).forEach(([key, count]) => {
      if (count > maxCount) {
        maxCount = count
        const [from, to] = key.split('→')
        topPair = { from, to, count }
      }
    })

    return topPair
  }

  const todayReferrals = getTodayReferrals()
  const topPair = getTopBusinessPair()

  const stats = [
    {
      id: 1,
      name: 'Businesses in Network',
      value: businesses.length,
      icon: '🏪',
      color: 'blue',
      description: 'Active businesses'
    },
    {
      id: 2,
      name: 'Referrals Today',
      value: todayReferrals,
      icon: '📧',
      color: 'green',
      description: 'Generated today'
    },
    {
      id: 3,
      name: 'Conversion Rate',
      value: `${conversionRate}%`,
      icon: '📈',
      color: 'purple',
      description: 'Mock conversion'
    },
    {
      id: 4,
      name: 'Top Business Pair',
      value: topPair.count > 0 ? `${topPair.count}x` : 'N/A',
      icon: '🏆',
      color: 'yellow',
      description: topPair.count > 0 ? `${topPair.from} → ${topPair.to}` : 'No data yet',
      isLarge: true
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        icon: 'bg-blue-100',
        text: 'text-blue-600',
        border: 'border-blue-200'
      },
      green: {
        bg: 'bg-green-50',
        icon: 'bg-green-100',
        text: 'text-green-600',
        border: 'border-green-200'
      },
      purple: {
        bg: 'bg-purple-50',
        icon: 'bg-purple-100',
        text: 'text-purple-600',
        border: 'border-purple-200'
      },
      yellow: {
        bg: 'bg-yellow-50',
        icon: 'bg-yellow-100',
        text: 'text-yellow-600',
        border: 'border-yellow-200'
      }
    }
    return colors[color] || colors.blue
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const colors = getColorClasses(stat.color)
        
        return (
          <div
            key={stat.id}
            className={`${colors.bg} rounded-lg border ${colors.border} p-5 hover:shadow-md transition-shadow`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {stat.name}
                </p>
                <p className={`text-3xl font-bold ${colors.text}`}>
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500 mt-1 truncate">
                  {stat.description}
                </p>
              </div>
              <div className={`${colors.icon} rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 ml-3`}>
                <span className="text-2xl">{stat.icon}</span>
              </div>
            </div>

            {/* Additional info for top business pair */}
            {stat.isLarge && topPair.count > 0 && (
              <div className="mt-3 pt-3 border-t border-yellow-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600 truncate flex-1">
                    {topPair.from}
                  </span>
                  <span className="text-gray-400 mx-2">→</span>
                  <span className="text-gray-600 truncate flex-1 text-right">
                    {topPair.to}
                  </span>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default StatsOverview

