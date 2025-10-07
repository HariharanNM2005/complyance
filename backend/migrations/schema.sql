
CREATE TABLE IF NOT EXISTS scenarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    scenario_name VARCHAR(255) NOT NULL,
    monthly_invoice_volume INT NOT NULL,
    num_ap_staff INT NOT NULL,
    avg_hours_per_invoice DECIMAL(5,2) NOT NULL,
    hourly_wage DECIMAL(10,2) NOT NULL,
    error_rate_manual DECIMAL(5,2) NOT NULL,
    error_cost DECIMAL(10,2) NOT NULL,
    time_horizon_months INT NOT NULL,
    one_time_implementation_cost DECIMAL(15,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Add indexes for better performance
    INDEX idx_scenario_name (scenario_name),
    INDEX idx_created_at (created_at)
);

-- Insert sample data for testing
INSERT INTO scenarios (
    scenario_name, 
    monthly_invoice_volume, 
    num_ap_staff, 
    avg_hours_per_invoice, 
    hourly_wage, 
    error_rate_manual, 
    error_cost, 
    time_horizon_months, 
    one_time_implementation_cost
) VALUES 
('Sample Scenario 1', 2000, 3, 0.17, 30.00, 0.50, 100.00, 36, 50000.00),
('Small Business', 500, 1, 0.25, 25.00, 1.00, 75.00, 24, 25000.00),
('Enterprise', 10000, 8, 0.15, 35.00, 0.30, 150.00, 48, 100000.00)
ON DUPLICATE KEY UPDATE scenario_name = scenario_name;
