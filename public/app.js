const { useState, useEffect } = React;

const API_URL = 'http://localhost:3001/api';

function App() {
  const [businesses, setBusinesses] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [referrals, setReferrals] = useState([]);
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [latestReferral, setLatestReferral] = useState(null);

  // Form states
  const [newBusiness, setNewBusiness] = useState({ name: '', category: '', email: '' });
  const [newCustomer, setNewCustomer] = useState({ email: '', name: '' });
  const [visitForm, setVisitForm] = useState({ customer_email: '', business_id: '', timestamp: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [businessesRes, customersRes, referralsRes, statsRes] = await Promise.all([
        fetch(`${API_URL}/businesses`),
        fetch(`${API_URL}/customers`),
        fetch(`${API_URL}/referrals`),
        fetch(`${API_URL}/stats`)
      ]);

      setBusinesses(await businessesRes.json());
      setCustomers(await customersRes.json());
      setReferrals(await referralsRes.json());
      setStats(await statsRes.json());
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleAddBusiness = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/businesses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBusiness)
      });
      await response.json();
      setNewBusiness({ name: '', category: '', email: '' });
      loadData();
    } catch (error) {
      console.error('Error adding business:', error);
    }
  };

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/customers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCustomer)
      });
      await response.json();
      setNewCustomer({ email: '', name: '' });
      loadData();
    } catch (error) {
      console.error('Error adding customer:', error);
    }
  };

  const handleLogVisit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLatestReferral(null);

    try {
      const response = await fetch(`${API_URL}/visits`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_email: visitForm.customer_email,
          business_id: visitForm.business_id,
          timestamp: visitForm.timestamp || new Date().toISOString()
        })
      });

      const data = await response.json();
      setLatestReferral(data.generated_referral);
      setVisitForm({ customer_email: '', business_id: '', timestamp: '' });
      loadData();
      setActiveTab('demo');
    } catch (error) {
      console.error('Error logging visit:', error);
      alert('Error generating referral. Make sure the API server is running and Claude API key is set.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-indigo-600">🔄 LocalLoop</h1>
          <p className="text-gray-600 mt-1">AI-Powered Neighborhood Business Referral Network</p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm mt-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            {['dashboard', 'demo', 'businesses', 'customers'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 border-b-2 font-medium text-sm ${
                  activeTab === tab
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <DashboardTab stats={stats} referrals={referrals} />
        )}
        
        {activeTab === 'demo' && (
          <DemoTab
            visitForm={visitForm}
            setVisitForm={setVisitForm}
            handleLogVisit={handleLogVisit}
            loading={loading}
            latestReferral={latestReferral}
            businesses={businesses}
            customers={customers}
          />
        )}
        
        {activeTab === 'businesses' && (
          <BusinessesTab
            businesses={businesses}
            newBusiness={newBusiness}
            setNewBusiness={setNewBusiness}
            handleAddBusiness={handleAddBusiness}
          />
        )}
        
        {activeTab === 'customers' && (
          <CustomersTab
            customers={customers}
            newCustomer={newCustomer}
            setNewCustomer={setNewCustomer}
            handleAddCustomer={handleAddCustomer}
          />
        )}
      </main>
    </div>
  );
}

function DashboardTab({ stats, referrals }) {
  if (!stats) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Businesses" value={stats.totalBusinesses} icon="🏪" color="bg-blue-500" />
        <StatCard title="Customers" value={stats.totalCustomers} icon="👥" color="bg-green-500" />
        <StatCard title="Visits" value={stats.totalVisits} icon="📍" color="bg-purple-500" />
        <StatCard title="Referrals" value={stats.totalReferrals} icon="✉️" color="bg-orange-500" />
      </div>

      {/* Recent Referrals */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Referrals</h2>
        <div className="space-y-4">
          {stats.recentReferrals && stats.recentReferrals.length > 0 ? (
            stats.recentReferrals.map(referral => (
              <ReferralCard key={referral.id} referral={referral} />
            ))
          ) : (
            <p className="text-gray-500">No referrals yet. Log a customer visit to generate one!</p>
          )}
        </div>
      </div>
    </div>
  );
}

function DemoTab({ visitForm, setVisitForm, handleLogVisit, loading, latestReferral, businesses, customers }) {
  return (
    <div className="space-y-6">
      {/* Visit Logging Form */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">🎯 Log Customer Visit</h2>
        <p className="text-gray-600 mb-6">Simulate a customer visit to trigger AI-powered referral generation</p>
        
        <form onSubmit={handleLogVisit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Customer Email</label>
            <select
              value={visitForm.customer_email}
              onChange={(e) => setVisitForm({ ...visitForm, customer_email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Select a customer</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.email}>
                  {customer.name} ({customer.email})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Business Visited</label>
            <select
              value={visitForm.business_id}
              onChange={(e) => setVisitForm({ ...visitForm, business_id: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Select a business</option>
              {businesses.map(business => (
                <option key={business.id} value={business.id}>
                  {business.name} ({business.category})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Visit Time (optional)</label>
            <input
              type="datetime-local"
              value={visitForm.timestamp}
              onChange={(e) => setVisitForm({ ...visitForm, timestamp: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
            <p className="text-xs text-gray-500 mt-1">Leave empty to use current time</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
          >
            {loading ? '🤖 Generating AI Referral...' : '✨ Log Visit & Generate Referral'}
          </button>
        </form>
      </div>

      {/* Generated Referral Display */}
      {latestReferral && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg shadow-lg p-6 border-2 border-green-200">
          <div className="flex items-center mb-4">
            <span className="text-3xl mr-3">✅</span>
            <h2 className="text-2xl font-bold text-green-800">Referral Generated!</h2>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="mb-4 pb-4 border-b">
              <p className="text-sm text-gray-600">From: <span className="font-semibold">{latestReferral.fromBusiness.name}</span></p>
              <p className="text-sm text-gray-600">To: <span className="font-semibold">{latestReferral.toBusiness.name}</span></p>
              <p className="text-sm text-gray-600">Customer: <span className="font-semibold">{latestReferral.customerEmail}</span></p>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Subject:</p>
                <p className="text-lg font-semibold text-gray-800">{latestReferral.emailSubject}</p>
              </div>
              
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Email Body:</p>
                <div className="bg-gray-50 p-4 rounded border border-gray-200">
                  <p className="text-gray-700 whitespace-pre-wrap">{latestReferral.emailBody}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BusinessesTab({ businesses, newBusiness, setNewBusiness, handleAddBusiness }) {
  return (
    <div className="space-y-6">
      {/* Add Business Form */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Business</h2>
        <form onSubmit={handleAddBusiness} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Business Name"
              value={newBusiness.name}
              onChange={(e) => setNewBusiness({ ...newBusiness, name: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              required
            />
            <select
              value={newBusiness.category}
              onChange={(e) => setNewBusiness({ ...newBusiness, category: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Select Category</option>
              <option value="coffee">Coffee</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="grocery">Grocery</option>
              <option value="services">Services</option>
            </select>
          </div>
          <input
            type="email"
            placeholder="Business Email"
            value={newBusiness.email}
            onChange={(e) => setNewBusiness({ ...newBusiness, email: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Add Business
          </button>
        </form>
      </div>

      {/* Business List */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Network Businesses ({businesses.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {businesses.map(business => (
            <div key={business.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
              <h3 className="font-bold text-lg text-gray-800">{business.name}</h3>
              <p className="text-sm text-indigo-600 font-semibold capitalize">{business.category}</p>
              <p className="text-xs text-gray-500 mt-2">{business.email}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CustomersTab({ customers, newCustomer, setNewCustomer, handleAddCustomer }) {
  return (
    <div className="space-y-6">
      {/* Add Customer Form */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Customer</h2>
        <form onSubmit={handleAddCustomer} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="email"
              placeholder="Customer Email"
              value={newCustomer.email}
              onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              required
            />
            <input
              type="text"
              placeholder="Customer Name"
              value={newCustomer.name}
              onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Add Customer
          </button>
        </form>
      </div>

      {/* Customer List */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Customers ({customers.length})</h2>
        <div className="space-y-2">
          {customers.map(customer => (
            <div key={customer.id} className="border border-gray-200 rounded-lg p-3 flex justify-between items-center">
              <div>
                <p className="font-semibold text-gray-800">{customer.name || 'No name'}</p>
                <p className="text-sm text-gray-600">{customer.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
        </div>
        <div className={`${color} w-12 h-12 rounded-full flex items-center justify-center text-2xl`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function ReferralCard({ referral }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2">
        <div>
          <p className="font-semibold text-gray-800">{referral.from_business_name} → {referral.to_business_name}</p>
          <p className="text-sm text-gray-600">{referral.customer_email}</p>
        </div>
        <span className="text-xs text-gray-500">{new Date(referral.created_at).toLocaleString()}</span>
      </div>
      <p className="text-sm text-indigo-600 font-medium mt-2">{referral.email_subject}</p>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));

