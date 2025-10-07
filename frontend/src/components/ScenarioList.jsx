import React from 'react';

const ScenarioList = ({ scenarios, onLoadScenario, onDeleteScenario, loading }) => {
  if (scenarios.length === 0) {
    return (
      <div className="scenarios-section">
        <h3>💾 Saved Scenarios</h3>
        <p style={{ textAlign: 'center', color: '#6c757d', fontStyle: 'italic' }}>
          No saved scenarios yet. Save your first scenario to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="scenarios-section">
      <h3>💾 Saved Scenarios ({scenarios.length})</h3>
      <div className="scenarios-list">
        {scenarios.map(scenario => (
          <div key={scenario.id} className="scenario-item">
            <div className="scenario-info">
              <div className="scenario-name">{scenario.scenario_name}</div>
              <div className="scenario-meta">
                {scenario.monthly_invoice_volume.toLocaleString()} invoices/month • 
                {scenario.num_ap_staff} staff • 
                Created {new Date(scenario.created_at).toLocaleDateString()}
              </div>
            </div>
            <div className="scenario-actions">
              <button 
                className="btn btn-primary btn-small"
                onClick={() => onLoadScenario(scenario.id)}
                disabled={loading}
              >
                Load
              </button>
              <button 
                className="btn btn-danger btn-small"
                onClick={() => onDeleteScenario(scenario.id)}
                disabled={loading}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScenarioList;
