import React from 'react';

const ResultsDisplay = ({ results, timeHorizon }) => {
  if (!results) return null;

  return (
    <div className="results-section">
      <h3>📊 ROI Analysis Results</h3>
      <div className="results-grid">
        <div className="result-card">
          <div className="result-value">${results.monthly_savings.toLocaleString()}</div>
          <div className="result-label">Monthly Savings</div>
        </div>
        
        <div className="result-card">
          <div className="result-value">{results.payback_months}</div>
          <div className="result-label">Payback (Months)</div>
        </div>
        
        <div className="result-card">
          <div className="result-value">{results.roi_percentage}%</div>
          <div className="result-label">ROI ({timeHorizon} months)</div>
        </div>
        
        <div className="result-card">
          <div className="result-value">${results.cumulative_savings.toLocaleString()}</div>
          <div className="result-label">Cumulative Savings</div>
        </div>
        
        <div className="result-card">
          <div className="result-value">${results.net_savings.toLocaleString()}</div>
          <div className="result-label">Net Savings</div>
        </div>
        
        <div className="result-card">
          <div className="result-value">${results.labor_cost_manual.toLocaleString()}</div>
          <div className="result-label">Current Labor Cost/Month</div>
        </div>
      </div>
      
      <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#e8f5e8', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#2e7d32' }}>💡 Key Insights</h4>
        <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#2e7d32' }}>
          <li>Automation will save you <strong>${results.monthly_savings.toLocaleString()}</strong> per month</li>
          <li>Payback period is only <strong>{results.payback_months} months</strong></li>
          <li>ROI of <strong>{results.roi_percentage}%</strong> over {timeHorizon} months</li>
          <li>Total savings: <strong>${results.cumulative_savings.toLocaleString()}</strong></li>
        </ul>
      </div>
    </div>
  );
};

export default ResultsDisplay;
