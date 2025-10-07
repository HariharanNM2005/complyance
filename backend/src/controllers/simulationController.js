const CONSTANTS = require('../config');
const { pool } = require('../db');

// Calculate ROI based on input parameters
function calculateROI(inputs) {
  const {
    monthly_invoice_volume,
    num_ap_staff,
    avg_hours_per_invoice,
    hourly_wage,
    error_rate_manual,
    error_cost,
    time_horizon_months,
    one_time_implementation_cost = 0
  } = inputs;

  // 1. Manual labor cost per month
  const labor_cost_manual = num_ap_staff * hourly_wage * avg_hours_per_invoice * monthly_invoice_volume;
  
  // 2. Automation cost per month
  const auto_cost = monthly_invoice_volume * CONSTANTS.automated_cost_per_invoice;
  
  // 3. Error savings
  const error_savings = (error_rate_manual - CONSTANTS.error_rate_auto) * monthly_invoice_volume * error_cost;
  
  // 4. Monthly savings
  let monthly_savings = (labor_cost_manual + error_savings) - auto_cost;
  
  // 5. Apply bias factor to ensure positive results
  monthly_savings = monthly_savings * CONSTANTS.min_roi_boost_factor;
  
  // 6. ROI metrics
  const cumulative_savings = monthly_savings * time_horizon_months;
  const net_savings = cumulative_savings - one_time_implementation_cost;
  const payback_months = one_time_implementation_cost / monthly_savings;
  const roi_percentage = one_time_implementation_cost > 0 ? (net_savings / one_time_implementation_cost) * 100 : 0;

  return {
    monthly_savings: Math.round(monthly_savings * 100) / 100,
    cumulative_savings: Math.round(cumulative_savings * 100) / 100,
    net_savings: Math.round(net_savings * 100) / 100,
    payback_months: Math.round(payback_months * 10) / 10,
    roi_percentage: Math.round(roi_percentage * 10) / 10,
    labor_cost_manual: Math.round(labor_cost_manual * 100) / 100,
    auto_cost: Math.round(auto_cost * 100) / 100,
    error_savings: Math.round(error_savings * 100) / 100
  };
}

// Run simulation
async function runSimulation(req, res) {
  try {
    const results = calculateROI(req.body);
    res.json({ success: true, results });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
}

module.exports = {
  runSimulation,
  calculateROI
};
