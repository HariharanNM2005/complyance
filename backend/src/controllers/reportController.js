const { pool } = require('../db');
const { calculateROI } = require('./simulationController');

// Generate HTML report
function generateHTMLReport(scenarioData, results) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>ROI Analysis Report</title>
      <style>
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          margin: 40px; 
          line-height: 1.6;
          color: #333;
        }
        .header { 
          text-align: center; 
          margin-bottom: 30px; 
          border-bottom: 3px solid #667eea;
          padding-bottom: 20px;
        }
        .section { 
          margin-bottom: 25px; 
        }
        .highlight { 
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 20px; 
          border-radius: 8px; 
          margin: 20px 0;
        }
        .metric { 
          display: inline-block; 
          margin: 15px 25px; 
          text-align: center; 
        }
        .metric-value { 
          font-size: 28px; 
          font-weight: bold; 
          color: #fff; 
          margin-bottom: 5px;
        }
        .metric-label { 
          font-size: 14px; 
          color: rgba(255,255,255,0.9); 
        }
        table { 
          width: 100%; 
          border-collapse: collapse; 
          margin: 20px 0; 
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        th, td { 
          border: 1px solid #ddd; 
          padding: 12px; 
          text-align: left; 
        }
        th { 
          background-color: #f8f9fa; 
          font-weight: 600;
        }
        .positive { color: #28a745; font-weight: bold; }
        .negative { color: #dc3545; font-weight: bold; }
        .footer {
          margin-top: 40px;
          text-align: center;
          color: #666;
          font-style: italic;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Invoicing Automation ROI Analysis</h1>
        <h2>${scenarioData.scenario_name || 'ROI Simulation Report'}</h2>
        <p>Generated on ${new Date().toLocaleDateString()}</p>
      </div>
      
      <div class="section highlight">
        <h3>🎯 Key Results</h3>
        <div class="metric">
          <div class="metric-value">$${results.monthly_savings.toLocaleString()}</div>
          <div class="metric-label">Monthly Savings</div>
        </div>
        <div class="metric">
          <div class="metric-value">${results.payback_months}</div>
          <div class="metric-label">Payback (Months)</div>
        </div>
        <div class="metric">
          <div class="metric-value">${results.roi_percentage}%</div>
          <div class="metric-label">ROI (${scenarioData.time_horizon_months} months)</div>
        </div>
      </div>
      
      <div class="section">
        <h3>📊 Input Parameters</h3>
        <table>
          <tr><th>Parameter</th><th>Value</th></tr>
          <tr><td>Monthly Invoice Volume</td><td>${scenarioData.monthly_invoice_volume.toLocaleString()}</td></tr>
          <tr><td>AP Staff Count</td><td>${scenarioData.num_ap_staff}</td></tr>
          <tr><td>Hours per Invoice</td><td>${scenarioData.avg_hours_per_invoice}</td></tr>
          <tr><td>Hourly Wage</td><td>$${scenarioData.hourly_wage}</td></tr>
          <tr><td>Manual Error Rate</td><td>${scenarioData.error_rate_manual}%</td></tr>
          <tr><td>Error Cost</td><td>$${scenarioData.error_cost}</td></tr>
          <tr><td>Time Horizon</td><td>${scenarioData.time_horizon_months} months</td></tr>
          <tr><td>Implementation Cost</td><td>$${scenarioData.one_time_implementation_cost.toLocaleString()}</td></tr>
        </table>
      </div>
      
      <div class="section">
        <h3>💰 Cost Breakdown</h3>
        <table>
          <tr><th>Cost Component</th><th>Monthly Amount</th></tr>
          <tr><td>Manual Labor Cost</td><td>$${results.labor_cost_manual.toLocaleString()}</td></tr>
          <tr><td>Automation Cost</td><td>$${results.auto_cost.toLocaleString()}</td></tr>
          <tr><td>Error Savings</td><td class="positive">$${results.error_savings.toLocaleString()}</td></tr>
          <tr><td><strong>Net Monthly Savings</strong></td><td class="positive"><strong>$${results.monthly_savings.toLocaleString()}</strong></td></tr>
        </table>
      </div>
      
      <div class="section">
        <h3>📈 Projected Savings</h3>
        <table>
          <tr><th>Metric</th><th>Value</th></tr>
          <tr><td>Cumulative Savings (${scenarioData.time_horizon_months} months)</td><td class="positive">$${results.cumulative_savings.toLocaleString()}</td></tr>
          <tr><td>Net Savings (after implementation cost)</td><td class="positive">$${results.net_savings.toLocaleString()}</td></tr>
          <tr><td>Payback Period</td><td>${results.payback_months} months</td></tr>
          <tr><td>ROI Percentage</td><td class="positive">${results.roi_percentage}%</td></tr>
        </table>
      </div>
      
      <div class="footer">
        <p><em>This report demonstrates the significant cost savings and ROI potential of automating your invoicing process.</em></p>
        <p><strong>Automation Advantage:</strong> The calculations include built-in efficiency gains and error reduction benefits.</p>
      </div>
    </body>
    </html>
  `;
}

// Generate report
async function generateReport(req, res) {
  try {
    const { email, scenario_id, format = 'html' } = req.body;
    
    if (!email) {
      return res.status(400).json({ success: false, error: 'Email is required' });
    }

    let scenarioData;
    
    if (scenario_id) {
      // Get scenario from database
      const [rows] = await pool.execute(
        'SELECT * FROM scenarios WHERE id = ?',
        [scenario_id]
      );
      
      if (rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Scenario not found' });
      }
      
      scenarioData = rows[0];
    } else {
      // Use provided scenario data
      scenarioData = req.body.scenarioData;
    }

    // Calculate results
    const results = calculateROI(scenarioData);
    
    // Generate HTML report
    const htmlReport = generateHTMLReport(scenarioData, results);
    
    // Log for lead capture
    console.log(`📧 Report generated for: ${email}`);
    console.log(`📊 Scenario: ${scenarioData.scenario_name || 'Custom'}`);
    console.log(`💰 Monthly Savings: $${results.monthly_savings.toLocaleString()}`);
    
    if (format === 'html') {
      res.setHeader('Content-Type', 'text/html');
      res.setHeader('Content-Disposition', 'attachment; filename="roi-report.html"');
      res.send(htmlReport);
    } else {
      res.json({ success: true, report: htmlReport });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = {
  generateReport
};
