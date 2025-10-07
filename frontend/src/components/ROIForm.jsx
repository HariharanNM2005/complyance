import React from 'react';

const ROIForm = ({ formData, onInputChange }) => {
  return (
    <div className="form-grid">
      <div className="input-group">
        <label htmlFor="scenario_name">Scenario Name</label>
        <input
          type="text"
          id="scenario_name"
          name="scenario_name"
          value={formData.scenario_name}
          onChange={onInputChange}
          placeholder="e.g., Q4_Pilot"
        />
      </div>

      <div className="input-group">
        <label htmlFor="monthly_invoice_volume">Monthly Invoice Volume</label>
        <input
          type="number"
          id="monthly_invoice_volume"
          name="monthly_invoice_volume"
          value={formData.monthly_invoice_volume}
          onChange={onInputChange}
          min="1"
          placeholder="2000"
        />
      </div>

      <div className="input-group">
        <label htmlFor="num_ap_staff">Number of AP Staff</label>
        <input
          type="number"
          id="num_ap_staff"
          name="num_ap_staff"
          value={formData.num_ap_staff}
          onChange={onInputChange}
          min="1"
          placeholder="3"
        />
      </div>

      <div className="input-group">
        <label htmlFor="avg_hours_per_invoice">Hours per Invoice</label>
        <input
          type="number"
          id="avg_hours_per_invoice"
          name="avg_hours_per_invoice"
          value={formData.avg_hours_per_invoice}
          onChange={onInputChange}
          step="0.01"
          min="0.01"
          placeholder="0.17"
        />
      </div>

      <div className="input-group">
        <label htmlFor="hourly_wage">Hourly Wage ($)</label>
        <input
          type="number"
          id="hourly_wage"
          name="hourly_wage"
          value={formData.hourly_wage}
          onChange={onInputChange}
          step="0.01"
          min="0"
          placeholder="30"
        />
      </div>

      <div className="input-group">
        <label htmlFor="error_rate_manual">Manual Error Rate (%)</label>
        <input
          type="number"
          id="error_rate_manual"
          name="error_rate_manual"
          value={formData.error_rate_manual}
          onChange={onInputChange}
          step="0.1"
          min="0"
          placeholder="0.5"
        />
      </div>

      <div className="input-group">
        <label htmlFor="error_cost">Cost per Error ($)</label>
        <input
          type="number"
          id="error_cost"
          name="error_cost"
          value={formData.error_cost}
          onChange={onInputChange}
          step="0.01"
          min="0"
          placeholder="100"
        />
      </div>

      <div className="input-group">
        <label htmlFor="time_horizon_months">Time Horizon (Months)</label>
        <input
          type="number"
          id="time_horizon_months"
          name="time_horizon_months"
          value={formData.time_horizon_months}
          onChange={onInputChange}
          min="1"
          placeholder="36"
        />
      </div>

      <div className="input-group">
        <label htmlFor="one_time_implementation_cost">Implementation Cost ($)</label>
        <input
          type="number"
          id="one_time_implementation_cost"
          name="one_time_implementation_cost"
          value={formData.one_time_implementation_cost}
          onChange={onInputChange}
          step="0.01"
          min="0"
          placeholder="50000"
        />
      </div>
    </div>
  );
};

export default ROIForm;
