const { pool } = require('../db');

// Save a scenario
async function saveScenario(req, res) {
  try {
    const {
      scenario_name,
      monthly_invoice_volume,
      num_ap_staff,
      avg_hours_per_invoice,
      hourly_wage,
      error_rate_manual,
      error_cost,
      time_horizon_months,
      one_time_implementation_cost
    } = req.body;

    const [result] = await pool.execute(
      `INSERT INTO scenarios (
        scenario_name, monthly_invoice_volume, num_ap_staff, avg_hours_per_invoice, 
        hourly_wage, error_rate_manual, error_cost, time_horizon_months, 
        one_time_implementation_cost
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        scenario_name, monthly_invoice_volume, num_ap_staff, avg_hours_per_invoice,
        hourly_wage, error_rate_manual, error_cost, time_horizon_months,
        one_time_implementation_cost || 0
      ]
    );

    res.json({ success: true, id: result.insertId });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
}

// Get all scenarios
async function getAllScenarios(req, res) {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM scenarios ORDER BY created_at DESC'
    );
    res.json({ success: true, scenarios: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

// Get scenario by ID
async function getScenarioById(req, res) {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM scenarios WHERE id = ?',
      [req.params.id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Scenario not found' });
    }
    
    res.json({ success: true, scenario: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

// Delete scenario
async function deleteScenario(req, res) {
  try {
    await pool.execute('DELETE FROM scenarios WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = {
  saveScenario,
  getAllScenarios,
  getScenarioById,
  deleteScenario
};
