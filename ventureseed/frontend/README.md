# VentureSeed — Digital Capital Campaign Frontend

A high-performance crowdfunding and capital campaign web application built for next-generation startups, deeptech labs, and green hardware initiatives in India.

Designed with a premium fintech SaaS aesthetic featuring navy blue, white, and teal accents, responsive layouts, live interactive demo personas, and native Indian Rupee (INR - ₹) financial formatting.

---

## 🚀 Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS & PostCSS
- **Routing**: React Router v6
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **API Client**: Centralized Axios layer with JWT interceptor & demo mode fallbacks

---

## 📂 Project Structure

```
ventureseed/frontend/
├── .env.example               # Environment template with backend API base URL
├── .env                       # Local environment configuration
├── index.html                 # App entry point
├── package.json               # Dependencies and scripts
├── postcss.config.js          # PostCSS configuration
├── tailwind.config.js         # Tailwind configuration (custom navy and brand teal palette)
├── vite.config.js             # Vite configuration with '@' alias
├── public/
│   └── seedling.svg           # Favicon and brand vector
├── src/
│   ├── assets/                # Media assets and logos
│   ├── components/
│   │   ├── common/            # Reusable design system components
│   │   │   ├── Badge.jsx          # Status and category badges
│   │   │   ├── Button.jsx         # Buttons with loading states and variants
│   │   │   ├── Card.jsx           # Fintech card container with subtle hover effects
│   │   │   ├── EmptyState.jsx     # Dynamic empty state display
│   │   │   ├── ErrorAlert.jsx     # Alert banner with dismiss
│   │   │   ├── FormInput.jsx      # Inputs, select, and textarea with currency prefix
│   │   │   ├── LoadingSpinner.jsx # Polished loading spinners
│   │   │   ├── Modal.jsx          # Accessible dialog with backdrop blur & ESC dismiss
│   │   │   ├── ProgressBar.jsx    # Animated funding progress bar
│   │   │   ├── StatCard.jsx       # KPI card with trend indicators
│   │   │   └── Table.jsx          # Responsive data table
│   │   ├── campaign/          # Campaign-specific widgets
│   │   │   ├── CampaignCard.jsx       # Campaign preview card with progress
│   │   │   ├── CampaignFilterBar.jsx  # Search, category chips, and sort controls
│   │   │   └── ContributionModal.jsx  # Simulated UPI/Card backing dialog & receipt
│   │   ├── dashboard/         # Analytics widgets
│   │   │   ├── MetricChart.jsx        # Recharts Area & Bar charts for funding velocity
│   │   │   └── ActivityList.jsx       # Real-time backer stream
│   │   └── navigation/        # Layout navigation
│   │       ├── Header.jsx             # Top bar with role switch dropdown & mobile menu
│   │       ├── Sidebar.jsx            # Dashboard sidebar with role-aware routes
│   │       └── Footer.jsx             # Platform links, regulatory sandbox disclosures
│   ├── context/
│   │   ├── AuthContext.jsx            # Authentication and session manager
│   │   └── NotificationContext.jsx    # Toast notification manager
│   ├── hooks/
│   │   ├── useAuth.js                 # Hook for accessing user and session state
│   │   ├── useNotification.js         # Hook for triggering toast alerts
│   │   └── useDebounce.js             # Hook for smooth real-time search filtering
│   ├── layouts/
│   │   ├── MainLayout.jsx             # Public view with Header and Footer
│   │   ├── DashboardLayout.jsx        # Workspace view with Sidebar and Header
│   │   └── AuthLayout.jsx             # Centered authentication view
│   ├── pages/
│   │   ├── LandingPage.jsx            # Hero, stats, featured campaigns, how-it-works
│   │   ├── LoginPage.jsx              # Login with 1-click demo persona quick-logins
│   │   ├── RegisterPage.jsx           # Registration with role selection (Creator/Backer)
│   │   ├── ExplorePage.jsx            # Full marketplace with multi-criteria filtering
│   │   ├── CampaignDetailsPage.jsx    # Campaign narrative, tiers, updates & backing
│   │   ├── ProfilePage.jsx            # User profile editing and instant role switcher
│   │   ├── UnauthorizedPage.jsx       # 401 unauthenticated guard
│   │   ├── AccessDeniedPage.jsx       # 403 role violation guard
│   │   ├── NotFoundPage.jsx           # 404 missing route guard
│   │   ├── creator/
│   │   │   ├── CreatorDashboardPage.jsx # Analytics, backer metrics, and Recharts
│   │   │   ├── CreateCampaignPage.jsx   # Campaign launch form with live card preview
│   │   │   └── ManageCampaignsPage.jsx  # Status control (Publish/Pause/Close) & editing
│   │   └── backer/
│   │       ├── BackerDashboardPage.jsx      # Backer portfolio, impact, and telemetry
│   │       └── ContributionHistoryPage.jsx  # Transaction log & printable receipt view
│   ├── routes/
│   │   ├── AppRoutes.jsx              # Central router configuration
│   │   └── ProtectedRoute.jsx         # Role-based route guard
│   ├── services/
│   │   ├── api.js                     # Centralized Axios client (baseURL: http://localhost:8080)
│   │   ├── auth.service.js            # Auth API integration with demo fallback
│   │   ├── campaign.service.js        # Campaign CRUD API integration
│   │   ├── contribution.service.js    # Contribution API integration
│   │   ├── payment.service.js         # Simulated UPI & card payment gateway
│   │   └── mockData.js                # Initial dataset and localStorage persistence
│   ├── utils/
│   │   ├── currency.js                # Indian Rupee (INR - ₹) formatting & percentages
│   │   ├── date.js                    # Date calculations and days-remaining helpers
│   │   └── validators.js              # Form validation functions
│   ├── App.jsx                        # Application root
│   ├── index.css                      # Tailwind base and custom styling
│   └── main.jsx                       # Entry bootstrap
```

---

## ⚡ Quick Start (Windows PowerShell)

Run these exact commands in Windows PowerShell to install and start the frontend development server:

```powershell
# 1. Navigate to the frontend directory
cd "e:\VentureSeed — Digital Capital Campaign\ventureseed\frontend"

# 2. Install dependencies (if not already installed)
npm install

# 3. Start the Vite development server
npm run dev
```

The frontend will be live at:
👉 **`http://localhost:5173`**

To verify a production build:
```powershell
npm run build
```

---

## 🎭 Interactive Demo Personas

The application includes a built-in interactive demo environment with reactive `localStorage` persistence so you can test all creator, backer, and transaction flows immediately without needing the backend running.

You can switch personas at any time from the **Top Banner Dropdown**, the **Login Page**, or the **Profile Page**:

| Persona | Name | Role | Email | Password |
|---|---|---|---|---|
| **Creator** | Arjun Verma | `CREATOR` | `creator@ventureseed.io` | `creator123` |
| **Backer** | Priya Sharma | `BACKER` | `backer@ventureseed.io` | `backer123` |

### Key Interactive Flows to Try:
1. **Back a Campaign**: Visit any campaign (e.g. AuraPay) and click **"Back this Campaign"**. Choose an amount (e.g. ₹2,500), pick a simulated UPI method, and click **Confirm**. Observe the live progress bar and raised totals update instantly!
2. **Create a Campaign**: Switch to Creator mode, go to **"Launch a Campaign"**, fill in the details with the live card preview, and publish it. The new campaign appears immediately in your dashboard and the public explorer.
3. **Manage Campaigns**: Pause, resume, edit, or close campaigns from the **"Manage Campaigns"** studio.
4. **Transaction Receipt**: Go to **"Contribution History"**, click **"Receipt"** on any entry to view and print/download the simulated voucher.

---

## 🔌 Connecting to the Future Spring Boot Backend

The frontend is architected to connect directly to the upcoming Spring Boot backend at `http://localhost:8080`.

### 1. Centralized Axios Configuration (`src/services/api.js`)
- Configured to use `import.meta.env.VITE_API_BASE_URL`, defaulting to `http://localhost:8080`.
- Automatically attaches the JWT `Authorization: Bearer <token>` header to all outgoing requests.
- Handles centralized 401 session expirations and network timeouts.

### 2. Toggling Between Demo Mode and Live Backend
In `.env`:
```properties
# Backend API Base URL
VITE_API_BASE_URL=http://localhost:8080

# Set to false to force live HTTP requests to the Spring Boot backend
VITE_ENABLE_DEMO_MODE=false
```

### 3. Backend Endpoints Expected by Services

#### Auth Endpoints:
- `POST /api/auth/login` → `{ email, password }` returns `{ token, user }`
- `POST /api/auth/register` → `{ fullName, username, email, password, role }` returns `{ token, user }`

#### Campaign Endpoints:
- `GET /api/campaigns` → supports query params `search`, `category`, `status`, `sortBy`
- `GET /api/campaigns/:id` → single campaign details
- `GET /api/campaigns/featured` → top featured campaigns
- `GET /api/campaigns/creator/:creatorId` → creator's campaigns
- `POST /api/campaigns` → create new campaign
- `PUT /api/campaigns/:id` → update campaign details
- `DELETE /api/campaigns/:id` → remove campaign

#### Contribution & Payment Endpoints:
- `GET /api/contributions` → supports `backerId` or `campaignId` filters
- `POST /api/contributions` → record contribution
- `POST /api/payments/process` → test payment processing

---

## 🛡️ Important Disclaimers
- **Simulated Transactions**: VentureSeed frontend operates purely in simulation demo mode during this phase. No real monetary transactions or banking APIs are invoked.
- **Currency**: All figures and progress meters use Indian Rupees (INR - ₹).
