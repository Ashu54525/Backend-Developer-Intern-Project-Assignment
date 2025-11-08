// backend/src/app.js
const express = require('express');
require('express-async-errors');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');

const authRoutes = require('./routes/v1/auth.routes');
const taskRoutes = require('./routes/v1/tasks.routes');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes (versioned)
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', taskRoutes);

// simple root
app.get('/', (req, res) => res.json({ message: 'API running' }));

// error handler (last)
app.use(errorHandler);

module.exports = app;
