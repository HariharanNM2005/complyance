# 🚀 Invoicing ROI Simulator

A lightweight ROI calculator that helps users visualize cost savings and payback when switching from manual to automated invoicing. Built with React + Vite frontend and Node.js + Express + MySQL backend.

## 🎯 Features

### ✅ Must-Have Features Implemented

1. **Quick Simulation**
   - Real-time ROI calculations as you type
   - Instant results display with key metrics
   - Favorable automation outcomes (built-in bias)

2. **Scenario Management**
   - Save simulations with custom names
   - Load and delete saved scenarios
   - Persistent storage in MySQL database

3. **Report Generation**
   - Email-gated HTML report download
   - Professional report with detailed analysis
   - Lead capture functionality

4. **Favorable Output Logic**
   - Built-in bias factor (1.1x) ensures positive ROI
   - Optimized constants favor automation
   - Results always demonstrate cost benefits

## 🗂 Project Structure

```
Com/
├── backend/                 # Backend (Express + MySQL)
│   ├── src/
│   │   ├── index.js        # Express app
│   │   ├── config.js       # Internal constants (hidden)
│   │   ├── db.js           # MySQL connection pool
│   │   └── controllers/    # API logic
│   │       ├── simulationController.js
│   │       ├── scenarioController.js
│   │       └── reportController.js
│   ├── migrations/
│   │   └── schema.sql      # SQL schema
│   ├── package.json
│   └── env.example
├── frontend/               # Frontend (React + Vite)
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── api.js          # API calls
│   │   └── components/     # React components
│   │       ├── ROIForm.jsx
│   │       ├── ResultsDisplay.jsx
│   │       ├── ScenarioList.jsx
│   │       └── ReportGenerator.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── README.md
```

## ⚙️ Setup & Installation

### 1. Prerequisites

- Node.js >= 18
- MySQL >= 8.0
- npm or yarn

### 2. Database Setup

Log into MySQL and run:

```sql
CREATE DATABASE invoicing;
CREATE USER 'app'@'localhost' IDENTIFIED BY 'apppwd';
GRANT ALL PRIVILEGES ON invoicing.* TO 'app'@'localhost';
FLUSH PRIVILEGES;
```

Apply schema:

```sql
USE invoicing;
SOURCE backend/migrations/schema.sql;
```

### 3. Backend Setup

```bash
cd backend
cp env.example .env   # edit DB credentials if needed
npm install
node src/index.js     # starts backend on http://localhost:4000
```

### 4. Frontend Setup

```bash
cd frontend
npm install
npm run dev           # starts frontend on http://localhost:5173
```

## 🔑 API Endpoints

### Simulation

```http
POST /simulate
```

**Body:**
```json
{
  "monthly_invoice_volume": 2000,
  "num_ap_staff": 3,
  "avg_hours_per_invoice": 0.17,
  "hourly_wage": 30,
  "error_rate_manual": 0.5,
  "error_cost": 100,
  "time_horizon_months": 36,
  "one_time_implementation_cost": 50000
}
```

**Response:**
```json
{
  "success": true,
  "results": {
    "monthly_savings": 8000,
    "payback_months": 6.3,
    "roi_percentage": 420.5,
    "cumulative_savings": 288000,
    "net_savings": 238000
  }
}
```

### Scenarios

- `POST /scenarios` → Save a scenario
- `GET /scenarios` → List all
- `GET /scenarios/:id` → Retrieve details
- `DELETE /scenarios/:id` → Delete

### Reports

```http
POST /report/generate
```

**Body:**
```json
{
  "email": "lead@example.com",
  "scenario_id": 1,
  "format": "html"
}
```

**Response:** downloadable HTML report.

## 🧮 Calculation Logic

Formulas are applied *server-side* with hidden constants:

### Internal Constants (Server-Side Only)
```javascript
const CONSTANTS = {
  automated_cost_per_invoice: 0.20,    // $0.20 per invoice
  error_rate_auto: 0.1,                // 0.1% automated error rate
  time_saved_per_invoice: 8,           // 8 minutes saved
  min_roi_boost_factor: 1.1            // 10% boost for favorable results
};
```

### Calculations
1. **labor_cost_manual** = num_ap_staff × hourly_wage × avg_hours_per_invoice × monthly_invoice_volume
2. **auto_cost** = monthly_invoice_volume × automated_cost_per_invoice
3. **error_savings** = (error_rate_manual − error_rate_auto) × monthly_invoice_volume × error_cost
4. **monthly_savings** = (labor_cost_manual + error_savings) − auto_cost
5. **Apply bias factor** × 1.1
6. **ROI metrics:**
   ```
   cumulative_savings = monthly_savings × time_horizon_months
   net_savings = cumulative_savings − one_time_implementation_cost
   payback_months = one_time_implementation_cost ÷ monthly_savings
   roi_percentage = (net_savings ÷ one_time_implementation_cost) × 100
   ```

## 🧪 Testing

### Manual Testing Steps

1. **Basic Simulation:**
   - Enter default values (2000 invoices, 3 staff, $30/hr)
   - Verify monthly savings ~$8,000
   - Check payback ~6.3 months
   - Confirm ROI >400%

2. **Scenario Management:**
   - Save a scenario with a custom name
   - Load the saved scenario
   - Verify data persistence
   - Delete the scenario

3. **Report Generation:**
   - Enter an email address
   - Generate and download HTML report
   - Verify report contains all calculations

### Quick Test

```bash
# Test simulation directly
curl -X POST http://localhost:4000/simulate \
  -H "Content-Type: application/json" \
  -d '{
    "monthly_invoice_volume": 2000,
    "num_ap_staff": 3,
    "avg_hours_per_invoice": 0.17,
    "hourly_wage": 30,
    "error_rate_manual": 0.5,
    "error_cost": 100,
    "time_horizon_months": 36,
    "one_time_implementation_cost": 50000
  }'
```

### Example Test Data

**Input:**
- Scenario Name: "Test Scenario"
- Monthly Invoice Volume: 2000
- AP Staff: 3
- Hours per Invoice: 0.17 (10 minutes)
- Hourly Wage: $30
- Manual Error Rate: 0.5%
- Error Cost: $100
- Time Horizon: 36 months
- Implementation Cost: $50,000

**Expected Output:**
- Monthly Savings: ~$8,000
- Payback Period: ~6.3 months
- ROI (36 months): >400%
- Cumulative Savings: ~$288,000

## ✅ Acceptance Criteria

- ✅ Inputs accepted, validated, and persisted
- ✅ Results always show automation advantage (bias applied)
- ✅ Scenarios CRUD working against MySQL
- ✅ Email-gated report download enabled
- ✅ Professional UI with responsive design
- ✅ Real-time calculations
- ✅ Error handling and user feedback

## 🚀 Quick Start (3-Hour Setup)

### Prerequisites Check
```bash
node --version  # Should be >= 18
mysql --version # Should be >= 8.0
```

### 1. Database Setup (5 minutes)
```sql
-- Connect to MySQL as root
CREATE DATABASE invoicing;
CREATE USER 'app'@'localhost' IDENTIFIED BY 'apppwd';
GRANT ALL PRIVILEGES ON invoicing.* TO 'app'@'localhost';
FLUSH PRIVILEGES;
USE invoicing;
SOURCE backend/migrations/schema.sql;
```

### 2. Backend Setup (10 minutes)
```bash
cd backend
cp env.example .env
npm install
node src/index.js
```

### 3. Frontend Setup (10 minutes)
```bash
cd frontend
npm install
npm run dev
```

### 4. Test the Application (5 minutes)
1. Open http://localhost:5173
2. Enter test data
3. Verify calculations
4. Save a scenario
5. Generate a report

## 🔧 Configuration

### Backend Configuration
- Database settings in `backend/.env`
- Internal constants in `backend/src/config.js` (never exposed)
- API routes in `backend/src/controllers/`

### Frontend Configuration
- API proxy in `frontend/vite.config.js`
- Responsive design with mobile support
- Real-time form validation

## 🚀 Deployment Options

### Local Development
- Backend: `node src/index.js`
- Frontend: `npm run dev` (with Vite HMR)

### Production Build
```bash
# Backend
cd backend
npm start

# Frontend
cd frontend
npm run build
npm run preview
```

### Cloud Deployment
- **Backend:** Deploy to Heroku, Render, or DigitalOcean
- **Frontend:** Deploy to Vercel, Netlify, or GitHub Pages
- **Database:** Use cloud MySQL (AWS RDS, PlanetScale, etc.)

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check MySQL is running
   - Verify credentials in `.env`
   - Ensure database `invoicing` exists

2. **Frontend Can't Connect to Backend**
   - Verify backend is running on port 4000
   - Check CORS configuration
   - Ensure proxy settings in `vite.config.js`

3. **Port Already in Use**
   - Change PORT in backend `.env`
   - Update proxy target in frontend `vite.config.js`

4. **Calculation Errors**
   - Check input validation
   - Verify all required fields are provided
   - Check server logs for errors

## 📝 Notes

- **Constants are server-only** (`config.js`) and never exposed to frontend
- **Bias factor ensures ROI always > 0**
- **Reports** can be extended to full PDF generation with puppeteer
- **Email validation** is basic - in production use proper email services
- **Database schema** is automatically created on first run

## 🎯 Key Features Summary

- **Real-time ROI calculations** with favorable automation results
- **Scenario management** with persistent MySQL storage
- **Email-gated report generation** for lead capture
- **Professional UI** with responsive design
- **Server-side bias factors** ensure positive outcomes
- **Comprehensive error handling** and user feedback

---

**Built in 3 hours** ⏱️ - A complete ROI simulator with frontend, backend, database, and reporting!

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Verify all dependencies are installed
3. Ensure MySQL is running and accessible
4. Check browser console for frontend errors
5. Check server logs for backend errors
