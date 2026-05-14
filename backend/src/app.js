// CI/CD Role: Initializes Express application middleware and routing logic separate from network binding to facilitate Supertest automation.
const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/task.routes');
const { errorHandler } = require('./middleware/error.middleware');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Base Route for health check / CI verification
app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'Backend API is running properly' });
});

// API Routes
app.use('/tasks', taskRoutes);

// Error Handling Middleware
app.use(errorHandler);

module.exports = app;
