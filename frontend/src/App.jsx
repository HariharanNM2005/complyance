import React, { useState, useEffect } from 'react';
import { simulationAPI, scenarioAPI, reportAPI } from './api';
import ROIForm from './components/ROIForm';
import ResultsDisplay from './components/ResultsDisplay';
import ScenarioList from './components/ScenarioList';
import ReportGenerator from './components/ReportGenerator';

function App() {
  const [formData, setFormData] = useState({
    scenario_name: '',
    monthly_invoice_volume: 2000,
    num_ap_staff: 3,
    avg_hours_per_invoice: 0.17,
    hourly_wage: 30,
    error_rate_manual: 0.5,
    error_cost: 100,
    time_horizon_months: 36,
    one_time_implementation_cost: 50000
  });

  const [results, setResults] = useState(null);
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Calculate results whenever form data changes
  useEffect(() => {
    calculateResults();
  }, [formData]);

  // Load scenarios on component mount
  useEffect(() => {
    loadScenarios();
  }, []);

  const calculateResults = async () => {
    try {
      setError('');
      const response = await simulationAPI.simulate(formData);
      setResults(response.data.results);
    } catch (error) {
      console.error('Error calculating results:', error);
      setError('Failed to calculate results. Please check your inputs.');
    }
  };

  const loadScenarios = async () => {
    try {
      const response = await scenarioAPI.getAll();
      setScenarios(response.data.scenarios);
    } catch (error) {
      console.error('Error loading scenarios:', error);
      setError('Failed to load saved scenarios.');
    }
  };

  const saveScenario = async () => {
    if (!formData.scenario_name.trim()) {
      setError('Please enter a scenario name');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await scenarioAPI.save(formData);
      await loadScenarios();
      setSuccess('Scenario saved successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error saving scenario:', error);
      setError('Failed to save scenario. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const loadScenario = async (scenarioId) => {
    try {
      setLoading(true);
      setError('');
      const response = await scenarioAPI.getById(scenarioId);
      const scenario = response.data.scenario;
      
      setFormData({
        scenario_name: scenario.scenario_name,
        monthly_invoice_volume: scenario.monthly_invoice_volume,
        num_ap_staff: scenario.num_ap_staff,
        avg_hours_per_invoice: parseFloat(scenario.avg_hours_per_invoice),
        hourly_wage: parseFloat(scenario.hourly_wage),
        error_rate_manual: parseFloat(scenario.error_rate_manual),
        error_cost: parseFloat(scenario.error_cost),
        time_horizon_months: scenario.time_horizon_months,
        one_time_implementation_cost: parseFloat(scenario.one_time_implementation_cost)
      });
      
      setSuccess('Scenario loaded successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error loading scenario:', error);
      setError('Failed to load scenario. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const deleteScenario = async (scenarioId) => {
    if (!confirm('Are you sure you want to delete this scenario?')) {
      return;
    }

    try {
      setLoading(true);
      setError('');
      await scenarioAPI.delete(scenarioId);
      await loadScenarios();
      setSuccess('Scenario deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error deleting scenario:', error);
      setError('Failed to delete scenario. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const generateReport = async (email) => {
    if (!results) {
      setError('Please run a simulation first');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const response = await reportAPI.generate({
        email,
        scenarioData: formData,
        results: results
      });

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data], { type: 'text/html' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'roi-report.html');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      setSuccess('Report generated and downloaded successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error generating report:', error);
      setError('Failed to generate report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'scenario_name' ? value : parseFloat(value) || 0
    }));
  };

  return (
    <div className="app">
      <h1>🚀 Invoicing ROI Simulator</h1>
      <p style={{ textAlign: 'center', color: '#6c757d', marginBottom: '2rem' }}>
        Calculate your return on investment for automating invoice processing
      </p>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <h2>📝 Input Parameters</h2>
      <ROIForm formData={formData} onInputChange={handleInputChange} />

      <ResultsDisplay 
        results={results} 
        timeHorizon={formData.time_horizon_months} 
      />

      <div className="button-group">
        <button 
          className="btn btn-primary" 
          onClick={saveScenario}
          disabled={loading}
        >
          {loading && <span className="loading"></span>}
          {loading ? 'Saving...' : '💾 Save Scenario'}
        </button>
        <button 
          className="btn btn-secondary" 
          onClick={calculateResults}
          disabled={loading}
        >
          🔄 Recalculate
        </button>
      </div>

      <ScenarioList 
        scenarios={scenarios}
        onLoadScenario={loadScenario}
        onDeleteScenario={deleteScenario}
        loading={loading}
      />

      <ReportGenerator 
        onGenerateReport={generateReport}
        loading={loading}
        disabled={!results}
      />

      <div style={{ marginTop: '2rem', textAlign: 'center', color: '#6c757d', fontSize: '0.9rem' }}>
        <p>💡 <strong>Tip:</strong> Results include built-in efficiency gains and automation advantages</p>
        <p>📊 All calculations are performed server-side with optimized parameters</p>
      </div>
    </div>
  );
}

export default App;