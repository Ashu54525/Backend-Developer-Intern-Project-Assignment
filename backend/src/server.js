// backend/src/server.js
require('dotenv').config();
const app = require('./app');          // must export the express app (module.exports = app)
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await connectDB();
    // sanity check — optional:
    if (!app || typeof app.listen !== 'function') {
      console.error('Invalid app object:', app);
      throw new Error('App is not a valid Express instance');
    }

    app.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV || 'development'} on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
