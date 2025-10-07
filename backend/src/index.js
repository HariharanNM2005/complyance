const express = require('express');
const cors = require('cors');
const { testConnection, initializeDatabase } = require('./db');

// Import controllers
const simulationController = require('./controllers/simulationController');
const scenarioController = require('./controllers/scenarioController');
const reportController = require('./controllers/reportController');

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Invoicing ROI Simulator API is running',
    timestamp: new Date().toISOString()
  });
});

// API Routes

// Simulation endpoints
app.post('/simulate', simulationController.runSimulation);

// Scenario endpoints
app.post('/scenarios', scenarioController.saveScenario);
app.get('/scenarios', scenarioController.getAllScenarios);
app.get('/scenarios/:id', scenarioController.getScenarioById);
app.delete('/scenarios/:id', scenarioController.deleteScenario);

// Report endpoints
app.post('/report/generate', reportController.generateReport);

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({ 
    success: false, 
    error: 'Internal server error' 
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    error: 'Endpoint not found' 
  });
});

// Start server
async function startServer() {
  try {
    // Test database connection
    const dbConnected = await testConnection();
    if (!dbConnected) {
      console.error('❌ Failed to connect to database. Please check your configuration.');
      process.exit(1);
    }

    // Initialize database tables
    const dbInitialized = await initializeDatabase();
    if (!dbInitialized) {
      console.error('❌ Failed to initialize database tables.');
      process.exit(1);
    }

    // Start the server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/health`);
      console.log(`🔗 API endpoints:`);
      console.log(`   POST /simulate - Run ROI simulation`);
      console.log(`   POST /scenarios - Save scenario`);
      console.log(`   GET  /scenarios - List scenarios`);
      console.log(`   GET  /scenarios/:id - Get scenario`);
      console.log(`   DELETE /scenarios/:id - Delete scenario`);
      console.log(`   POST /report/generate - Generate report`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
