import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

// The database connection is started before the HTTP server so failed startup is visible immediately.
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`StudySprint Pro API running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  });
