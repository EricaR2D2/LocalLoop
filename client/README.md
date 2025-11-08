# LocalLoop Client - React App

Modern React application built with Vite and Tailwind CSS for the LocalLoop business referral network.

## 🚀 Features

### Components

1. **App.jsx** (Main Container)
   - State management for businesses, customers, and referrals
   - Fetches data from API on mount
   - Orchestrates all child components

2. **BusinessList.jsx**
   - Displays all businesses in the network as cards
   - Shows business name, category, description, and special offers
   - Click to select business for logging visits
   - "Register New Business" button opens modal

3. **BusinessForm.jsx** (Modal)
   - Form to register new businesses
   - Fields: name, category (dropdown), email, description, special offer
   - POST to `/api/businesses`
   - Refreshes business list on success

4. **CustomerForm.jsx**
   - Two modes: Existing Customer or New Customer
   - Select existing customer or add new one
   - Log visit button triggers referral generation
   - Shows success message with recommended business

5. **ReferralFeed.jsx**
   - Displays recent referrals in a feed
   - Expandable cards show full email content
   - Copy email and send email actions
   - Shows referral flow: Business A → Business B

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- Clean, modern design
- Responsive layout (mobile-friendly)
- Smooth transitions and hover effects
- Color-coded business categories

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 📦 Installation

```bash
npm install
```

## 🏃 Running the App

```bash
npm run dev
```

The app will start on `http://localhost:5173`

## 🔌 API Integration

The app connects to the backend API at `http://localhost:3001` via Vite proxy.

### API Endpoints Used:

- `GET /api/businesses` - Fetch all businesses
- `POST /api/businesses` - Register new business
- `GET /api/customers` - Fetch all customers
- `POST /api/customers` - Add new customer
- `POST /api/visits` - Log visit and generate referral
- `GET /api/referrals` - Fetch all referrals

## 📁 Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── BusinessList.jsx      # Business cards grid
│   │   ├── BusinessForm.jsx      # Register business modal
│   │   ├── CustomerForm.jsx      # Log visit form
│   │   └── ReferralFeed.jsx      # Referral activity feed
│   ├── App.jsx                   # Main app container
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Tailwind imports
├── index.html                    # HTML template
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
└── package.json                  # Dependencies
```

## 🎯 Usage Flow

1. **Register Businesses**: Click "Register New Business" to add businesses to the network
2. **Select Business**: Click on a business card to select it
3. **Log Visit**: Use the Customer Form to log a visit (existing or new customer)
4. **View Referrals**: See generated referrals in the Referral Feed
5. **Expand Referral**: Click on a referral to see the full email content
6. **Copy/Send Email**: Use action buttons to copy or send the referral email

## 🎨 Category Icons

- ☕ Coffee Shop
- 🥪 Lunch Spot
- 🍽️ Dinner Restaurant
- 🛒 Grocery/Market
- 📚 Services

## 🚀 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 👀 Preview Production Build

```bash
npm run preview
```

## 📝 Notes

- Make sure the backend API is running on port 3001
- The app uses Vite's proxy to avoid CORS issues
- All API calls are relative (`/api/*`) and proxied to the backend
- The app automatically refreshes data after mutations (add business, log visit, etc.)

