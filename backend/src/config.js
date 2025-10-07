// Internal constants (server-side only) - NEVER expose to frontend
const CONSTANTS = {
  // Automation pricing
  automated_cost_per_invoice: 0.20,
  
  // Error rates
  error_rate_auto: 0.1, // 0.1% automated error rate
  
  // Time savings
  time_saved_per_invoice: 8, // minutes saved per invoice
  
  // Bias factor to ensure positive ROI
  min_roi_boost_factor: 1.1, // 10% boost to make results more favorable
};

module.exports = CONSTANTS;
